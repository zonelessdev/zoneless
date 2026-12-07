/** The ID of a field that holds an ID or the object it expands into. */
export function IdOf(value: string | { id: string }): string {
  return typeof value === 'string' ? value : value.id;
}
