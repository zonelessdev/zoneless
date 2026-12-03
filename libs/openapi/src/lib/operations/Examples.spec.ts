import type { ApiExample, ApiOperation } from '../OpenApi';
import { OPERATIONS } from './index';

/** The example requests of an operation that send parameters. */
function ExampleRequests(operation: ApiOperation): [string, ApiExample][] {
  const name = `${operation.method.toUpperCase()} ${operation.path}`;
  return [operation.example, ...(operation.moreExamples ?? [])]
    .filter((example): example is ApiExample => Boolean(example?.params))
    .map((example, index) => [`${name} #${index + 1}`, example]);
}

describe('The example requests', () => {
  const examples = OPERATIONS.flatMap((operation) =>
    ExampleRequests(operation).map(
      ([name, example]) => [name, operation, example] as const
    )
  );

  it.each(examples)('%s passes the validation of its endpoint', (...args) => {
    const [, operation, example] = args;
    const schema = operation.body ?? operation.query;

    expect(schema).toBeDefined();
    expect(schema?.safeParse(example.params).error?.issues ?? []).toEqual([]);
  });

  it.each(examples)('%s names every ID in its path', (...args) => {
    const [, operation, example] = args;
    const ids = [...operation.path.matchAll(/\{(\w+)\}/g)].map(([, id]) => id);

    expect(Object.keys(example.path ?? {}).sort()).toEqual(ids.sort());
  });
});
