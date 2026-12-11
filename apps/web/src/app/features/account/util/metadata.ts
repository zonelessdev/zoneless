export type MetadataEntry = { key: string; value: string };

/** The metadata of an object. A payout or a top-up keeps values of its own there that are not text. */
export type Metadata = Record<string, unknown> | null | undefined;

/**
 * The keys and values an object's metadata has, less the keys to leave out.
 * A page shows these with `app-metadata-section`, and a side panel with
 * `app-panel-metadata`.
 */
export function MetadataEntries(
  metadata: Metadata,
  hide: string[] = []
): MetadataEntry[] {
  return Object.entries(metadata ?? {})
    .filter(([key, value]) => value != null && !hide.includes(key))
    .map(([key, value]) => ({ key, value: String(value) }));
}

/** The rows the metadata editor starts with: an empty one where there is no metadata. */
export function MetadataToArray(
  metadata: Record<string, string> | null | undefined
): MetadataEntry[] {
  const entries = MetadataEntries(metadata);
  return entries.length > 0 ? entries : [{ key: '', value: '' }];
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
