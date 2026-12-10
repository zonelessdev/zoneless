import { signal } from '@angular/core';
import { RunAction } from './action';

describe('RunAction', () => {
  it('shows the loader while the action runs and no error once it is done', async () => {
    const loading = signal(false);
    const error = signal('An earlier failure');
    let loadingDuringAction = false;

    await RunAction(loading, error, async () => {
      loadingDuringAction = loading();
    });

    expect(loadingDuringAction).toBe(true);
    expect(loading()).toBe(false);
    expect(error()).toBe('');
  });

  it('keeps the message of a failure and does not throw', async () => {
    const loading = signal(false);
    const error = signal('');

    await RunAction(loading, error, async () => {
      throw new Error('No such customer: cus_z_8Kd2');
    });

    expect(error()).toBe('No such customer: cus_z_8Kd2');
    expect(loading()).toBe(false);
  });

  it('gives a failure that has no message one a person can read', async () => {
    const loading = signal(false);
    const error = signal('');

    await RunAction(loading, error, async () => {
      throw 'unreadable';
    });

    expect(error()).toBe('Something went wrong. Try again.');
  });
});
