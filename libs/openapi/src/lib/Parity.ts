import {
  NormalizePath,
  OperationKeys,
  type ParityReport,
} from './CompareSpecs';
import type { ConformanceRequest } from './Conformance';
import type { OpenApiDocument } from './OpenApi';

/**
 * How much of a Stripe feature Zoneless has.
 * - `supported`: every endpoint of it.
 * - `partial`: some of its endpoints, or all of them with a part not carried out.
 * - `missing`: none of it.
 * - `not_applicable`: it belongs to what Zoneless does not offer, such as cards.
 */
export type ParityStatus =
  | 'supported'
  | 'partial'
  | 'missing'
  | 'not_applicable';

export interface ParityEndpoint {
  method: 'GET' | 'POST' | 'DELETE';
  path: string;
  /** Whether Zoneless has the endpoint. */
  supported: boolean;
  /** The parameters Stripe's takes that Zoneless's does not. */
  missingParameters?: string[];
  /** How many of the parameters Stripe's takes Zoneless's takes too. */
  parameters?: number;
  /** True when a conformance test has called it. */
  checked?: boolean;
  /** The parameters a conformance test has given it. */
  checkedParameters?: string[];
}

/** One row of the catalogue: a feature, and the Stripe endpoints it is made of. */
export interface ParityFeatureSpec {
  name: string;
  /**
   * The start of the paths of its endpoints, with `{}` for a placeholder, as
   * in `/v1/charges/{}/refunds`. An endpoint belongs to the feature with the
   * longest one that fits.
   */
  paths?: string[];
  /** Set for a feature that has no endpoint, or that Zoneless will not have. */
  status?: ParityStatus;
  /** A sentence shown with the feature, such as why it is left out. */
  note?: string;
  /**
   * What the endpoints take or return that is not carried out, a sentence
   * each. A feature that has every endpoint and a gap is `partial`.
   */
  gaps?: string[];
}

export interface ParityAreaSpec {
  name: string;
  description: string;
  features: ParityFeatureSpec[];
}

/** Something a conformance test checks, against Stripe and against the API. */
export interface ParityBehaviour {
  /** The situation: `An invoice item created for a draft invoice`. */
  subject: string;
  /** What is checked of it: `leaves the invoice a draft`. */
  name: string;
  /** `verified`: the API does as Stripe does. `gap`: it does not do so yet. */
  state: 'verified' | 'gap';
  /** The day the test last passed against Stripe. */
  checked: string;
}

export interface ParityFeature {
  name: string;
  status: ParityStatus;
  note?: string;
  gaps?: string[];
  /** What the conformance tests of the feature check. */
  behaviours?: ParityBehaviour[];
  endpoints: ParityEndpoint[];
}

export interface ParityArea {
  name: string;
  description: string;
  features: ParityFeature[];
}

/** `have` of `of`: a part of the score. */
export interface ParityCount {
  have: number;
  of: number;
}

/**
 * How close the API is to Stripe's, as one number. Each endpoint of Stripe
 * that applies counts the same. It scores nothing if Zoneless lacks it.
 * Otherwise half its score is the share of Stripe's parameters it takes, and
 * half the share of those a conformance test has given it.
 */
export interface ParityScore {
  /** From 0 to 100, to one decimal place. */
  percent: number;
  /** The endpoints of Stripe that apply, and how many Zoneless has. */
  endpoints: ParityCount;
  /** The parameters Stripe takes on those endpoints, and how many Zoneless takes. */
  parameters: ParityCount;
  /** The parameters both take, and how many a conformance test has given. */
  checked: ParityCount;
}

export interface Parity {
  /** The version of Stripe's API the comparison was made with. */
  stripeVersion: string;
  score: ParityScore;
  /** How many features have each status. */
  totals: Record<ParityStatus, number>;
  areas: ParityArea[];
}

const STATUSES: ParityStatus[] = [
  'supported',
  'partial',
  'missing',
  'not_applicable',
];

/** True when `path` is `prefix` or continues it at the start of a segment. */
function StartsWith(path: string, prefix: string): boolean {
  return path === prefix || path.startsWith(`${prefix}/`);
}

function StatusOf(
  spec: ParityFeatureSpec,
  endpoints: ParityEndpoint[],
  behaviours: ParityBehaviour[]
): ParityStatus {
  if (spec.status) {
    return spec.status;
  }
  const supported = endpoints.filter((each) => each.supported).length;
  if (supported === 0) {
    return 'missing';
  }
  const hasGap =
    !!spec.gaps?.length || behaviours.some((each) => each.state === 'gap');
  return supported === endpoints.length && !hasGap ? 'supported' : 'partial';
}

/** A share from 0 to 1, where having nothing to have is having all of it. */
function Share(have: number, of: number): number {
  return of === 0 ? 1 : have / of;
}

function Score(features: ParityFeature[]): ParityScore {
  const endpoints = features
    .filter((feature) => feature.status !== 'not_applicable')
    .flatMap((feature) => feature.endpoints);
  const supported = endpoints.filter((endpoint) => endpoint.supported);
  const Taken = (endpoint: ParityEndpoint) => endpoint.parameters ?? 0;
  const Missing = (endpoint: ParityEndpoint) =>
    endpoint.missingParameters?.length ?? 0;
  const Checked = (endpoint: ParityEndpoint) =>
    endpoint.checkedParameters?.length ?? 0;
  const Sum = (count: (endpoint: ParityEndpoint) => number) =>
    supported.reduce((total, endpoint) => total + count(endpoint), 0);

  const points = supported.reduce((total, endpoint) => {
    const taken = Taken(endpoint);
    const shape = Share(taken, taken + Missing(endpoint));
    // An endpoint that takes no parameter is checked by being called.
    const behaviour =
      taken === 0
        ? Number(endpoint.checked ?? false)
        : Checked(endpoint) / taken;
    return total + (shape + behaviour) / 2;
  }, 0);

  return {
    percent:
      endpoints.length === 0
        ? 0
        : Math.round((points / endpoints.length) * 1000) / 10,
    endpoints: { have: supported.length, of: endpoints.length },
    parameters: { have: Sum(Taken), of: Sum(Taken) + Sum(Missing) },
    checked: { have: Sum(Checked), of: Sum(Taken) },
  };
}

/** `billing_portal` for `/v1/billing_portal/sessions`, `v2/core` for `/v2/core/events`. */
function FirstSegment(path: string): string {
  const [, version, first] = path.split('/');
  return version === 'v1' ? first : `${version}/${first}`;
}

/** `/v1` and `/v2`: the versions of the API a spec has endpoints of. */
function Versions(spec: OpenApiDocument): string[] {
  return [
    ...new Set(Object.keys(spec.paths).map((path) => `/${path.split('/')[1]}`)),
  ];
}

/**
 * Every endpoint of Stripe's API, of each of its versions, under the feature
 * of the catalogue it belongs to, with whether Zoneless has it. An endpoint
 * no feature claims is listed under `other`, by the first segment of its
 * path, so none is left out. `conformance` is what the conformance tests
 * check, by the name of the feature they are of, and the requests they made.
 */
export function BuildParity(
  report: ParityReport,
  stripe: OpenApiDocument,
  catalog: ParityAreaSpec[],
  other: { name: string; description: string },
  conformance: {
    behaviours?: Map<string, ParityBehaviour[]>;
    requests?: ConformanceRequest[];
  } = {}
): Parity {
  const behaviours = conformance.behaviours ?? new Map();
  const requests = new Map(
    (conformance.requests ?? []).map((request) => [
      `${request.method.toLowerCase()} ${request.path}`,
      request,
    ])
  );
  const matched = new Map(
    report.operations.map((operation) => [
      `${operation.method} ${NormalizePath(operation.path)}`,
      operation,
    ])
  );
  const claims = catalog.flatMap((area) =>
    area.features.flatMap((feature) =>
      (feature.paths ?? []).map((prefix) => ({ prefix, feature }))
    )
  );
  const endpointsOf = new Map<ParityFeatureSpec, ParityEndpoint[]>();
  const unclaimed = new Map<string, ParityEndpoint[]>();

  const operations = Versions(stripe).flatMap((version) => [
    ...OperationKeys(stripe, version),
  ]);
  for (const [key, entry] of operations) {
    const operation = matched.get(key);
    const missingParameters = operation?.parameters.stripeOnly ?? [];
    const request = operation && requests.get(key);
    const checkedParameters = (request?.parameters ?? []).filter((parameter) =>
      operation?.shared.includes(parameter)
    );
    const endpoint: ParityEndpoint = {
      method: entry.method.toUpperCase() as ParityEndpoint['method'],
      path: entry.path,
      supported: operation !== undefined,
      ...(missingParameters.length > 0 && { missingParameters }),
      ...(operation && { parameters: operation.shared.length }),
      ...(request && { checked: true }),
      ...(checkedParameters.length > 0 && { checkedParameters }),
    };
    const path = NormalizePath(entry.path);
    const claim = claims
      .filter((each) => StartsWith(path, each.prefix))
      .sort((a, b) => b.prefix.length - a.prefix.length)[0];
    const list = claim
      ? endpointsOf.get(claim.feature) ?? []
      : unclaimed.get(FirstSegment(path)) ?? [];
    list.push(endpoint);
    if (claim) {
      endpointsOf.set(claim.feature, list);
    } else {
      unclaimed.set(FirstSegment(path), list);
    }
  }

  const Feature = (
    spec: ParityFeatureSpec,
    endpoints: ParityEndpoint[]
  ): ParityFeature => ({
    name: spec.name,
    status: StatusOf(spec, endpoints, behaviours.get(spec.name) ?? []),
    ...(spec.note && { note: spec.note }),
    ...(spec.gaps?.length && { gaps: spec.gaps }),
    ...(behaviours.has(spec.name) && {
      behaviours: behaviours.get(spec.name),
    }),
    endpoints: [...endpoints].sort(
      (a, b) => a.path.localeCompare(b.path) || a.method.localeCompare(b.method)
    ),
  });

  const areas: ParityArea[] = catalog.map((area) => ({
    name: area.name,
    description: area.description,
    features: area.features.map((feature) =>
      Feature(feature, endpointsOf.get(feature) ?? [])
    ),
  }));
  if (unclaimed.size > 0) {
    areas.push({
      ...other,
      features: [...unclaimed]
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([name, endpoints]) => Feature({ name }, endpoints)),
    });
  }

  const features = areas.flatMap((area) => area.features);
  return {
    stripeVersion: report.stripeVersion,
    score: Score(features),
    totals: Object.fromEntries(
      STATUSES.map((status) => [
        status,
        features.filter((feature) => feature.status === status).length,
      ])
    ) as Record<ParityStatus, number>,
    areas,
  };
}
