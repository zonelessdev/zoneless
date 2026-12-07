import { NextFunction, Request, Response } from 'express';
import { OPERATIONS, RESOURCES } from '@zoneless/openapi';
import { ApplyExpand, ParseExpand, ValidateExpandPaths } from '../utils/Expand';

const PLACEHOLDER = /\{\w+\}/g;

/** What each operation in the spec answers with: an object, or a list of it. */
const ANSWERS = OPERATIONS.map(({ method, path, response }) => {
  const type = 'list' in response ? response.list : response.type;
  const sample = RESOURCES.find((resource) => resource.type === type)?.example;
  return {
    method,
    // The routes are mounted below `/v1`, so a request's path starts after it.
    pattern: new RegExp(
      `^${path.replace(/^\/v1/, '').replace(PLACEHOLDER, '[^/]+')}/?$`
    ),
    placeholders: path.match(PLACEHOLDER)?.length ?? 0,
    object: (sample as { object?: string } | undefined)?.object,
    isList: 'list' in response,
  };
});

/** The operation a request is for. A path written out wins over a placeholder. */
function AnswerTo(req: Request): (typeof ANSWERS)[number] | undefined {
  return ANSWERS.filter(
    ({ method, pattern }) =>
      method === req.method.toLowerCase() && pattern.test(req.path)
  ).sort((a, b) => a.placeholders - b.placeholders)[0];
}

/**
 * Expands the fields a request names in `expand` in what its route answers
 * with, so that every route takes the parameter. A field that cannot be
 * expanded is refused before the route runs, so that a request is not
 * refused for it after it has acted. The parameter is taken off the body, so
 * that no route stores it on the object it writes.
 */
export function ExpandResponses(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const paths = ParseExpand(req);
  if (req.body && typeof req.body === 'object') {
    delete req.body.expand;
  }
  if (paths.length === 0) {
    next();
    return;
  }

  const answer = AnswerTo(req);
  if (answer?.object) {
    ValidateExpandPaths(paths, answer.object, answer.isList);
  }

  const SendJson = res.json;

  res.json = function (body: unknown): Response {
    res.json = SendJson;
    ApplyExpand(body, paths, req.user.account)
      .then((expanded) => SendJson.call(res, expanded))
      .catch(next);
    return res;
  };

  next();
}
