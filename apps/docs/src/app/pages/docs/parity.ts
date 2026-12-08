import type {
  ParityBehaviour,
  ParityEndpoint,
  ParityFeature,
  ParityStatus,
} from './data/types';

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

/** What is checked of one situation: its checks that came out the same way. */
export interface ParityBehaviourGroup {
  subject: string;
  names: string[];
}

/**
 * The behaviours of a feature that Zoneless has, or those it does not have
 * yet, with the checks of one situation together.
 */
export function ParityBehaviourGroups(
  feature: ParityFeature,
  state: ParityBehaviour['state']
): ParityBehaviourGroup[] {
  const groups = new Map<string, string[]>();
  for (const behaviour of feature.behaviours ?? []) {
    if (behaviour.state === state) {
      groups.set(behaviour.subject, [
        ...(groups.get(behaviour.subject) ?? []),
        behaviour.name,
      ]);
    }
  }
  return [...groups].map(([subject, names]) => ({ subject, names }));
}

/** How many checks the groups have between them. */
export function ParityBehaviourCount(groups: ParityBehaviourGroup[]): number {
  return groups.reduce((count, group) => count + group.names.length, 0);
}

/** The latest day a behaviour of the feature passed against Stripe. */
export function ParityChecked(feature: ParityFeature): string {
  return (feature.behaviours ?? [])
    .map((behaviour) => behaviour.checked)
    .sort()
    .reverse()[0];
}

/** `8 December 2026` for `2026-12-08`. */
export function ParityDate(day: string): string {
  return new Date(`${day}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** `4 behaviours that match Stripe`, for the control that shows or hides them. */
export function ParityMatches(count: number): string {
  return count === 1
    ? '1 behaviour that matches Stripe'
    : `${count} behaviours that match Stripe`;
}
