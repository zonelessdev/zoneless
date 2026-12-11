import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { ModalComponent } from '../../../../shared';
import { MetadataEdit } from '../../util/actions';
import { MetadataEditorComponent } from '../metadata-editor/metadata-editor.component';

/** The dialog that edits the metadata of an object: `[edit]="actions.metadata"`. */
@Component({
  selector: 'app-metadata-edit-modal',
  imports: [ModalComponent, MetadataEditorComponent],
  templateUrl: './metadata-edit-modal.component.html',
  styleUrl: './metadata-edit-modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MetadataEditModalComponent {
  // The dialog is the same whatever the object is.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  readonly edit = input.required<MetadataEdit<any>>();
}
