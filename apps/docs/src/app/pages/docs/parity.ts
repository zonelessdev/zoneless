import type { ParityEndpoint, ParityFeature, ParityStatus } from './data/types';

export const PARITY_STATUSES: ParityStatus[] = [
  'supported',
  'partial',
  'missing',
  'not_applicable',
];

export const PARITY_STATUS_LABELS: Record<ParityStatus, string> = {
  supported: 'Supported',
  partial: 'Partial',
  missing: 'Missing',
  not_applicable: 'Not applicable',
};

/** `5 of 6 endpoints`, or nothing for a feature that has no endpoint. */
export function ParityCoverage(feature: ParityFeature): string {
  const total = feature.endpoints.length;
  if (total === 0) {
    return '';
  }
  const supported = feature.endpoints.filter((each) => each.supported).length;
  return `${supported} of ${total} ${total === 1 ? 'endpoint' : 'endpoints'}`;
}

/** What to say beside an endpoint: that it is missing, or what it leaves out. */
export function ParityEndpointNote(endpoint: ParityEndpoint): string {
  if (!endpoint.supported) {
    return 'Missing';
  }
  const count = endpoint.missingParameters?.length ?? 0;
  if (count === 0) {
    return '';
  }
  return `${count} ${count === 1 ? 'parameter' : 'parameters'} left out`;
}
