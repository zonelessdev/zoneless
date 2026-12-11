/** @jest-environment node */

import { DialogAction, FormPanel, MetadataEdit } from './actions';

type Product = { id: string; metadata?: Record<string, string> | null };

const product: Product = { id: 'prod_z_3Wn8', metadata: { tier: 'gold' } };
const refused = new Error('This product has prices and cannot be deleted.');

describe('DialogAction', () => {
  it('does what confirming does to the object it was opened for, then closes', async () => {
    const action = jest.fn().mockResolvedValue(undefined);
    const dialog = new DialogAction<Product>(action);

    dialog.Open(product);
    expect(dialog.open()).toBe(true);
    await dialog.Confirm();

    expect(action).toHaveBeenCalledWith(product, undefined);
    expect(dialog.open()).toBe(false);
    expect(dialog.loading()).toBe(false);
    expect(dialog.error()).toBe('');
  });

  it('stays open with what the API said when the action fails', async () => {
    const dialog = new DialogAction<Product>(
      jest.fn().mockRejectedValue(refused)
    );

    dialog.Open(product);
    await dialog.Confirm();

    expect(dialog.open()).toBe(true);
    expect(dialog.loading()).toBe(false);
    expect(dialog.error()).toBe(
      'This product has prices and cannot be deleted.'
    );
  });

  it('shows no earlier failure when it is opened again', async () => {
    const dialog = new DialogAction<Product>(
      jest.fn().mockRejectedValue(refused)
    );
    dialog.Open(product);
    await dialog.Confirm();

    dialog.Open(product);

    expect(dialog.error()).toBe('');
  });

  it('gives the action what the person chose', async () => {
    const action = jest.fn().mockResolvedValue(undefined);
    const dialog = new DialogAction<Product, 'now' | 'later'>(action);

    dialog.Open(product);
    await dialog.Confirm('later');

    expect(action).toHaveBeenCalledWith(product, 'later');
  });

  it('does nothing when it was not opened for an object', async () => {
    const action = jest.fn();

    await new DialogAction<Product>(action).Confirm();

    expect(action).not.toHaveBeenCalled();
  });

  it('runs an action a menu starts without opening', async () => {
    const action = jest.fn().mockResolvedValue(undefined);
    const dialog = new DialogAction<Product>(action);

    await dialog.Run(product);

    expect(action).toHaveBeenCalledWith(product, undefined);
    expect(dialog.open()).toBe(false);
  });

  it('opens with what the API said when an action a menu started fails', async () => {
    const action = jest.fn().mockRejectedValueOnce(refused);
    const dialog = new DialogAction<Product>(action);

    await dialog.Run(product);

    expect(dialog.open()).toBe(true);
    expect(dialog.error()).toBe(
      'This product has prices and cannot be deleted.'
    );

    action.mockResolvedValueOnce(undefined);
    await dialog.Confirm();

    expect(action).toHaveBeenCalledTimes(2);
    expect(dialog.open()).toBe(false);
  });
});

describe('MetadataEdit', () => {
  it('starts from a copy of the metadata the object has', () => {
    const edit = new MetadataEdit<Product>(jest.fn());

    edit.Open(product);

    expect(edit.draft()).toEqual({ tier: 'gold' });
    expect(edit.draft()).not.toBe(product.metadata);
  });

  it('saves what was entered, with an empty value for a key that was removed', async () => {
    const save = jest.fn().mockResolvedValue(undefined);
    const edit = new MetadataEdit<Product>(save);

    edit.Open(product);
    edit.draft.set({ order: '6735' });
    await edit.Confirm();

    expect(save).toHaveBeenCalledWith(product, { tier: '', order: '6735' });
    expect(edit.open()).toBe(false);
  });

  it('stays open with what the API said when the save fails', async () => {
    const edit = new MetadataEdit<Product>(
      jest.fn().mockRejectedValue(new Error('Metadata has too many keys.'))
    );

    edit.Open(product);
    await edit.Confirm();

    expect(edit.open()).toBe(true);
    expect(edit.error()).toBe('Metadata has too many keys.');
  });
});

describe('FormPanel', () => {
  function Build(save: Partial<Record<'create' | 'update', jest.Mock>> = {}) {
    const create = save.create ?? jest.fn().mockResolvedValue(undefined);
    const update = save.update ?? jest.fn().mockResolvedValue(undefined);
    const panel = new FormPanel<Product, { name: string }, { name?: string }>({
      create,
      update,
    });
    return { panel, create, update };
  }

  it('creates an object from what the form holds, then closes', async () => {
    const { panel, create, update } = Build();

    panel.OpenCreate();
    expect(panel.mode()).toBe('create');
    await panel.Save({ name: 'Standard' });

    expect(create).toHaveBeenCalledWith({ name: 'Standard' });
    expect(update).not.toHaveBeenCalled();
    expect(panel.open()).toBe(false);
  });

  it('updates the object it was opened to edit', async () => {
    const { panel, create, update } = Build();

    panel.OpenEdit(product);
    expect(panel.mode()).toBe('edit');
    expect(panel.editing()).toBe(product);
    await panel.Save({ name: 'Premium' });

    expect(update).toHaveBeenCalledWith(product, { name: 'Premium' });
    expect(create).not.toHaveBeenCalled();
    expect(panel.editing()).toBeNull();
  });

  it('stays open with what the API said when the save fails', async () => {
    const { panel } = Build({
      create: jest.fn().mockRejectedValue(new Error('Name is required.')),
    });

    panel.OpenCreate();
    await panel.Save({ name: '' });

    expect(panel.open()).toBe(true);
    expect(panel.loading()).toBe(false);
    expect(panel.error()).toBe('Name is required.');
  });

  it('opens with no earlier failure and no errors shown on its fields', async () => {
    const { panel } = Build({
      create: jest.fn().mockRejectedValue(new Error('Name is required.')),
    });
    panel.OpenCreate();
    panel.showErrors.set(true);
    await panel.Save({ name: '' });

    panel.OpenEdit(product);

    expect(panel.error()).toBe('');
    expect(panel.showErrors()).toBe(false);
  });
});
