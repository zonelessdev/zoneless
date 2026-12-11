import { Request, Response, NextFunction } from 'express';
import { z, ZodError, ZodSchema, ZodType } from 'zod';
import { AppError } from '../utils/AppError';
import { ERRORS } from '../utils/Errors';
import {
  CoerceFormBody,
  FORM_CONTENT_TYPE,
  UnsetEmptyValues,
} from '../utils/FormBody';

/** The name of a parameter as a form writes it: `shipping[address][line1]`. */
function ParameterName(path: PropertyKey[]): string {
  const [first, ...rest] = path.map(String);
  return first + rest.map((part) => `[${part}]`).join('');
}

function ValueAt(body: unknown, path: PropertyKey[]): unknown {
  return path.reduce<unknown>(
    (value, key) => (value as Record<PropertyKey, unknown> | null)?.[key],
    body
  );
}

/**
 * What to tell a request that gave an empty value to a field that cannot be
 * unset, as Stripe tells it.
 */
function CannotUnset(name: string): string {
  return (
    `You passed an empty value for '${name}'. An empty value is read as an ` +
    `attempt to unset a field, and '${name}' cannot be unset. Leave '${name}' ` +
    'out of the request or give it a value.'
  );
}

/** The refusal of a request that its schema does not take. */
function Refusal(error: ZodError): AppError {
  const message = error.issues
    .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
    .join(', ');
  return AppError.From(ERRORS.INVALID_REQUEST, `Validation Error: ${message}`);
}

/**
 * The query of a request as the schema of its endpoint reads it: a number
 * where the schema names a number, and a refusal of a value it does not
 * take. A route that lists takes its parameters from here.
 */
export function ValidateQuery<Schema extends ZodType>(
  schema: Schema,
  req: Request
): z.infer<Schema> {
  const result = schema.safeParse(CoerceFormBody(req.query, schema));
  if (!result.success) {
    throw Refusal(result.error);
  }
  return result.data;
}

export const ValidateRequest =
  (schema: ZodSchema) => (req: Request, res: Response, next: NextFunction) => {
    // Stripe's clients send the parameters of a DELETE in the query string.
    const inQuery =
      req.method === 'DELETE' && Object.keys(req.body ?? {}).length === 0;
    // The values of a form or a query are text. The schema says what each stands for.
    req.body =
      inQuery || req.is(FORM_CONTENT_TYPE)
        ? CoerceFormBody(inQuery ? req.query : req.body, schema)
        : UnsetEmptyValues(req.body, schema);
    const result = schema.safeParse(req.body);

    if (!result.success) {
      // An empty value that the schema refuses was an attempt to unset a
      // field that cannot be unset. Say that, and not what the field lacks.
      const emptied = result.error.issues.find(({ path }) => {
        const value = ValueAt(req.body, path);
        return path.length > 0 && (value === '' || value === null);
      });
      if (emptied) {
        next(
          AppError.From(
            ERRORS.INVALID_REQUEST,
            CannotUnset(ParameterName(emptied.path))
          )
        );
        return;
      }

      next(Refusal(result.error));
      return;
    }

    // What the schema made of the body: its defaults, and nothing it does
    // not name.
    req.body = result.data;
    next();
  };
