import { signal } from '@angular/core';
import { RunAction } from '../../../utils';
import { MetadataUpdate } from './metadata';

/**
 * A dialog that asks a person to confirm something of one object, such as
 * archiving it. An actions service holds one for each dialog it has, and says
 * what confirming does. A failure leaves the dialog open, with what the API
 * said in `error` for it to show.
 *
 * `Choice` is what the person chose in a dialog that offers more than yes.
 */
export class DialogAction<T, Choice = void> {
  readonly open = signal(false);
  readonly loading = signal(false);
  readonly error = signal('');
  readonly target = signal<T | null>(null);

  constructor(
    private readonly action: (target: T, choice: Choice) => Promise<void>
  ) {}

  Open(target: T): void {
    this.error.set('');
    this.target.set(target);
    this.open.set(true);
  }

  Close(): void {
    this.open.set(false);
  }

  async Confirm(choice: Choice): Promise<void> {
    const target = this.target();
    if (!target) return;
    await RunAction(this.loading, this.error, async () => {
      await this.action(target, choice);
      this.Close();
    });
  }

  /**
   * Runs the action at once, for a menu item that asks nothing first. The
   * dialog opens only when the action fails, to say why and to offer it again.
   */
  async Run(target: T, choice: Choice): Promise<void> {
    this.target.set(target);
    await this.Confirm(choice);
    this.open.set(!!this.error());
  }
}

/**
 * The dialog that edits the metadata of an object, which
 * `app-metadata-edit-modal` shows. `save` is given what to send so that the
 * object's metadata becomes what was entered.
 */
export class MetadataEdit<
  T extends { metadata?: Record<string, string> | null }
> {
  readonly draft = signal<Record<string, string>>({});
  private readonly dialog: DialogAction<T>;

  constructor(
    save: (target: T, metadata: Record<string, string>) => Promise<void>
  ) {
    this.dialog = new DialogAction((target) =>
      save(target, MetadataUpdate(target.metadata, this.draft()))
    );
  }

  get open() {
    return this.dialog.open;
  }

  get loading() {
    return this.dialog.loading;
  }

  get error() {
    return this.dialog.error;
  }

  Open(target: T): void {
    this.draft.set({ ...(target.metadata ?? {}) });
    this.dialog.Open(target);
  }

  Close(): void {
    this.dialog.Close();
  }

  Confirm(): Promise<void> {
    return this.dialog.Confirm();
  }
}

/**
 * The panel that creates an object, or edits one. `showErrors` is whether the
 * form in it shows what is wrong with its fields.
 */
export class FormPanel<T, Create, Update> {
  readonly open = signal(false);
  readonly mode = signal<'create' | 'edit'>('create');
  readonly loading = signal(false);
  readonly error = signal('');
  readonly showErrors = signal(false);
  readonly editing = signal<T | null>(null);

  constructor(
    private readonly save: {
      create: (data: Create) => Promise<void>;
      update: (editing: T, data: Update) => Promise<void>;
    }
  ) {}

  OpenCreate(): void {
    this.Show('create', null);
  }

  OpenEdit(editing: T): void {
    this.Show('edit', editing);
  }

  Close(): void {
    this.open.set(false);
    this.editing.set(null);
    this.showErrors.set(false);
  }

  async Save(data: Create | Update): Promise<void> {
    await RunAction(this.loading, this.error, async () => {
      const editing = this.editing();
      if (this.mode() === 'create') {
        await this.save.create(data as Create);
      } else if (editing) {
        await this.save.update(editing, data as Update);
      }
      this.Close();
    });
  }

  private Show(mode: 'create' | 'edit', editing: T | null): void {
    this.error.set('');
    this.mode.set(mode);
    this.editing.set(editing);
    this.showErrors.set(false);
    this.open.set(true);
  }
}
