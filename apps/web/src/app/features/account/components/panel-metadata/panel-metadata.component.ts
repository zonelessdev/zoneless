import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
} from '@angular/core';
import { Metadata, MetadataEntries } from '../../util/metadata';

/** The metadata of the object a side panel shows, which shows nothing of an object that has none. */
@Component({
  selector: 'app-panel-metadata',
  templateUrl: './panel-metadata.component.html',
  styleUrl: './panel-metadata.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PanelMetadataComponent {
  readonly metadata = input<Metadata>();

  /** Keys the panel shows elsewhere, such as the transaction of a payout. */
  readonly hide = input<string[]>([]);

  readonly entries = computed(() =>
    MetadataEntries(this.metadata(), this.hide())
  );
}
