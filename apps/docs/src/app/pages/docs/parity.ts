import type {
  ParityBehaviour,
  ParityEndpoint,
  ParityFeature,
  ParityCapability,
  ParityItem,
  ParityList,
  ParityStatus,
  ProductArea,
  ProductCapability,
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

/**
 * `5 of 6 endpoints`, or for a group `3 of 34 features`, not counting those
 * that do not apply. Nothing for a feature that has neither.
 */
export function ParityCoverage(feature: ParityFeature): string {
  if (feature.items) {
    const applicable = feature.items.filter(
      (item) => item.status !== 'not_applicable'
    );
    const supported = applicable.filter((item) => item.status === 'supported');
    return applicable.length === 0
      ? ''
      : `${supported.length} of ${applicable.length} ${
          applicable.length === 1 ? 'feature' : 'features'
        }`;
  }
  const total = feature.endpoints.length;
  if (total === 0) {
    return '';
  }
  const supported = feature.endpoints.filter((each) => each.supported).length;
  return `${supported} of ${total} ${total === 1 ? 'endpoint' : 'endpoints'}`;
}

/**
 * What to say beside an endpoint: that it is missing, or how many of its
 * parameters a test has checked against Stripe and how many it leaves out.
 */
export function ParityEndpointNote(endpoint: ParityEndpoint): string {
  if (!endpoint.supported) {
    return 'Missing';
  }
  const taken = endpoint.parameters ?? 0;
  const checked = endpoint.checkedParameters?.length ?? 0;
  const missing = endpoint.missingParameters?.length ?? 0;
  const parts = [
    taken > 0
      ? `${checked} of ${taken} ${
          taken === 1 ? 'parameter' : 'parameters'
        } checked`
      : endpoint.checked
      ? 'Checked'
      : 'Not checked',
    ...(missing > 0 ? [`${missing} left out`] : []),
  ];
  return parts.join(' · ');
}

/** True for an endpoint that has parameters to name: those checked, or left out. */
export function ParityHasParameters(endpoint: ParityEndpoint): boolean {
  return (
    (endpoint.checkedParameters?.length ?? 0) +
      (endpoint.missingParameters?.length ?? 0) >
    0
  );
}

/** `2,389` for 2389. */
export function ParityNumber(value: number): string {
  return value.toLocaleString('en-GB');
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

/** The status of a group, from those of its features. */
function GroupStatus(items: ParityItem[]): ParityStatus {
  const applicable = items.filter((item) => item.status !== 'not_applicable');
  if (applicable.length === 0) {
    return 'not_applicable';
  }
  if (applicable.every((item) => item.status === 'supported')) {
    return 'supported';
  }
  return applicable.every((item) => item.status === 'missing')
    ? 'missing'
    : 'partial';
}

/**
 * The features Stripe has outside its API, in the form the table of parity
 * shows: a row for each group, its features inside it, and a count of the
 * features by status. There are no endpoints here and no score.
 */
export function ProductParity(
  areas: ProductArea[],
  capabilities: ProductCapability[] = []
): ParityList {
  const items = areas.flatMap((area) =>
    area.groups.flatMap((group) => group.features)
  );
  return {
    capabilities: capabilities
      .map(
        (capability): ParityCapability => ({
          ...capability,
          needed: items.filter((item) => item.needs?.includes(capability.id))
            .length,
          alone: items.filter(
            (item) =>
              item.needs?.length === 1 && item.needs[0] === capability.id
          ).length,
        })
      )
      .sort((a, b) => b.needed - a.needed),
    totals: Object.fromEntries(
      PARITY_STATUSES.map((status) => [
        status,
        items.filter((item) => item.status === status).length,
      ])
    ) as ParityList['totals'],
    areas: areas.map((area) => ({
      name: area.name,
      description: area.description,
      features: area.groups.map((group) => ({
        name: group.name,
        status: GroupStatus(group.features),
        items: group.features,
        endpoints: [],
      })),
    })),
  };
}
