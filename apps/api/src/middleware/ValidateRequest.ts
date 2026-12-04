import { Request, Response, NextFunction } from 'express';
import { ZodSchema } from 'zod';
import { AppError } from '../utils/AppError';
import {
  CoerceFormBody,
  FORM_CONTENT_TYPE,
  UnsetEmptyValues,
} from '../utils/FormBody';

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
      // Format Zod errors into a readable string or array
      const errorMessage = result.error.issues
        .map((e) => `${e.path.join('.')}: ${e.message}`)
        .join(', ');

      // Throw our custom AppError with 400 Bad Request
      next(
        new AppError(
          `Validation Error: ${errorMessage}`,
          400,
          'invalid_request_error'
        )
      );
      return;
    }

    next();
  };
