export enum QueryOperators {
  '<' = '<',
  '<=' = '<=',
  '==' = '==',
  '>' = '>',
  '>=' = '>=',
  '!=' = '!=',
  'in' = 'in',
  'not-in' = 'not-in',
  /** Field existence check — value should be boolean. */
  exists = 'exists',
}

export interface QueryParameters {
  method: 'READ' | 'UPDATE' | 'DELETE';
  collection: string;
  parameters?: { key: string; operator: QueryOperators; value: unknown }[];
  orderBy?: { key: string; direction?: 'asc' | 'desc' }[];
  data?: Record<string, unknown>;
  limit?: number;
  /** ID of the document to start after, in the order `orderBy` gives. */
  startAfter?: string;
}
