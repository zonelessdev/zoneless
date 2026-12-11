import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
} from '@angular/core';
import { Metadata, MetadataEntries } from '../../util/metadata';

/** The metadata of an object on the page of its details, with the button that edits it. */
@Component({
  selector: 'app-metadata-section',
  templateUrl: './metadata-section.component.html',
  styleUrl: './metadata-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MetadataSectionComponent {
  readonly metadata = input<Metadata>();

  readonly edit = output<void>();

  readonly entries = computed(() => MetadataEntries(this.metadata()));
}
