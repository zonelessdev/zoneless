import { Component, computed, input, signal } from '@angular/core';
import type {
  ParityCount,
  ParityItem,
  ParityList,
  ParityStatus,
} from '../../pages/docs/data/types';
import {
  PARITY_STATUSES,
  PARITY_STATUS_LABELS,
  ParityBehaviourCount,
  ParityBehaviourGroups,
  ParityChecked,
  ParityCoverage,
  ParityDate,
  ParityEndpointNote,
  ParityHasParameters,
  ParityMatches,
  ParityNumber,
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
  readonly parity = input.required<ParityList>();
  readonly filter = signal<ParityStatus | null>(null);
  /** The capability whose features are shown, when one is chosen. */
  readonly capability = signal<string | null>(null);
  /** The endpoints and features that show what is folded away under them. */
  private readonly open = signal<ReadonlySet<object>>(new Set());

  readonly statuses = PARITY_STATUSES;
  readonly labels = PARITY_STATUS_LABELS;
  readonly ParityBehaviourCount = ParityBehaviourCount;
  readonly ParityBehaviourGroups = ParityBehaviourGroups;
  readonly ParityChecked = ParityChecked;
  readonly ParityCoverage = ParityCoverage;
  readonly ParityDate = ParityDate;
  readonly ParityHasParameters = ParityHasParameters;
  readonly ParityMatches = ParityMatches;
  readonly ParityEndpointNote = ParityEndpointNote;

  /** The areas with the features the filter lets through. */
  readonly areas = computed(() => {
    const status = this.filter();
    const capability = this.capability();
    const { areas } = this.parity();
    if (!status && !capability) {
      return areas;
    }
    const Shows = (item: ParityItem) =>
      (!status || item.status === status) &&
      (!capability || (item.needs?.includes(capability) ?? false));
    // A row that is a group keeps its features of the status, and goes when
    // it has none. Any other row is kept by its own status.
    return areas
      .map((area) => ({
        ...area,
        features: area.features
          .map((feature) =>
            feature.items
              ? {
                  ...feature,
                  items: feature.items.filter(Shows),
                }
              : feature
          )
          .filter((feature) =>
            feature.items
              ? feature.items.length > 0
              : !capability && feature.status === status
          ),
      }))
      .filter((area) => area.features.length > 0);
  });

  /** `118 of 433`. */
  Count(count: ParityCount): string {
    return `${ParityNumber(count.have)} of ${ParityNumber(count.of)}`;
  }

  IsOpen(item: object): boolean {
    return this.open().has(item);
  }

  /**
   * Shows what is folded away under an endpoint or a feature, or hides it
   * again: the parameters it leaves out, or the behaviours that match.
   */
  Toggle(item: object): void {
    this.open.update((current) => {
      const next = new Set(current);
      if (!next.delete(item)) {
        next.add(item);
      }
      return next;
    });
  }

  /** Shows the features that need one capability, or all of them again. */
  ToggleCapability(id: string): void {
    this.capability.update((current) => (current === id ? null : id));
  }

  /** `Email sending` for `email`. */
  CapabilityName(id: string): string {
    return (
      this.parity().capabilities?.find((each) => each.id === id)?.name ?? id
    );
  }

  /** Shows the features of one status, or of every status again. */
  ToggleFilter(status: ParityStatus): void {
    this.filter.update((current) => (current === status ? null : status));
  }
}
