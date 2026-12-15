import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  model,
  output,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';

/** Something to pick, with what to tell it by. */
export interface PickerOption {
  id: string;
  name: string;
  detail?: string;
}

/** Finds and picks some of the platform's objects, such as products. */
@Component({
  selector: 'app-option-picker',
  imports: [FormsModule],
  templateUrl: './option-picker.component.html',
  styleUrl: './option-picker.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OptionPickerComponent {
  readonly options = input.required<PickerOption[]>();
  readonly picked = model<PickerOption[]>([]);
  /** Whether more than one can be picked. */
  readonly multiple = input(false);
  readonly placeholder = input('Search');
  readonly invalid = input(false);
  /** What was typed, for the parent to look for more options with. */
  readonly searched = output<string>();

  readonly search = signal('');
  readonly found = computed(() => {
    const search = this.search().trim().toLowerCase();
    const picked = new Set(this.picked().map(({ id }) => id));
    return this.options()
      .filter(({ id }) => !picked.has(id))
      .filter(({ id, name, detail }) =>
        [id, name, detail].some((text) => text?.toLowerCase().includes(search))
      )
      .slice(0, 8);
  });
  readonly canPick = computed(
    () => this.multiple() || this.picked().length === 0
  );

  Search(text: string): void {
    this.search.set(text);
    this.searched.emit(text);
  }

  Pick(option: PickerOption): void {
    this.picked.update((picked) => [...picked, option]);
    this.Search('');
  }

  Remove(option: PickerOption): void {
    this.picked.update((picked) => picked.filter(({ id }) => id !== option.id));
  }
}
