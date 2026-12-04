export type MetadataEntry = { key: string; value: string };

export function MetadataToArray(
  metadata: Record<string, string> | null | undefined
): MetadataEntry[] {
  if (!metadata || Object.keys(metadata).length === 0) {
    return [{ key: '', value: '' }];
  }
  return Object.entries(metadata).map(([key, value]) => ({
    key,
    value: String(value),
  }));
}

export function MetadataFromArray(
  entries: MetadataEntry[]
): Record<string, string> {
  const metadata: Record<string, string> = {};
  for (const entry of entries) {
    if (entry.key !== '') {
      metadata[entry.key] = entry.value;
    }
  }
  return metadata;
}

/**
 * The metadata to send so that an object's metadata becomes `next`. An update
 * keeps the keys it does not name, so a key that was removed is sent with an
 * empty value, which removes it.
 */
export function MetadataUpdate(
  previous: Record<string, string> | null | undefined,
  next: Record<string, string>
): Record<string, string> {
  const removed = Object.keys(previous ?? {}).filter((key) => !(key in next));
  return { ...Object.fromEntries(removed.map((key) => [key, ''])), ...next };
}
