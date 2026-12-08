import { Component, computed, input, signal } from '@angular/core';
import type {
  Parity,
  ParityEndpoint,
  ParityStatus,
} from '../../pages/docs/data/types';
import {
  PARITY_STATUSES,
  PARITY_STATUS_LABELS,
  ParityBehaviours,
  ParityCoverage,
  ParityDate,
  ParityEndpointNote,
} from '../../pages/docs/parity';

/**
 * Every feature of Stripe's API and how much of it Zoneless has. A count at
 * the top filters the features to those of its status.
 */
@Component({
  selector: 'app-parity-table',
  templateUrl: './parity-table.html',
  styleUrl: './parity-table.scss',
})
export class ParityTable {
  readonly parity = input.required<Parity>();
  readonly filter = signal<ParityStatus | null>(null);
  /** The endpoints whose left-out parameters are shown. */
  private readonly open = signal<ReadonlySet<ParityEndpoint>>(new Set());

  readonly statuses = PARITY_STATUSES;
  readonly labels = PARITY_STATUS_LABELS;
  readonly ParityBehaviours = ParityBehaviours;
  readonly ParityCoverage = ParityCoverage;
  readonly ParityDate = ParityDate;
  readonly ParityEndpointNote = ParityEndpointNote;

  /** The areas with the features the filter lets through. */
  readonly areas = computed(() => {
    const status = this.filter();
    const { areas } = this.parity();
    if (!status) {
      return areas;
    }
    return areas
      .map((area) => ({
        ...area,
        features: area.features.filter((each) => each.status === status),
      }))
      .filter((area) => area.features.length > 0);
  });

  /** `an invoice item…` for `An invoice item…`, to follow other words. */
  LowerFirst(text: string): string {
    return text.charAt(0).toLowerCase() + text.slice(1);
  }

  IsOpen(endpoint: ParityEndpoint): boolean {
    return this.open().has(endpoint);
  }

  /** Shows the parameters an endpoint leaves out, or hides them again. */
  ToggleEndpoint(endpoint: ParityEndpoint): void {
    this.open.update((current) => {
      const next = new Set(current);
      if (!next.delete(endpoint)) {
        next.add(endpoint);
      }
      return next;
    });
  }

  /** Shows the features of one status, or of every status again. */
  ToggleFilter(status: ParityStatus): void {
    this.filter.update((current) => (current === status ? null : status));
  }
}
