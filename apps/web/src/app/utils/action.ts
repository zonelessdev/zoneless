import type { WritableSignal } from '@angular/core';

const FALLBACK_MESSAGE = 'Something went wrong. Try again.';

/**
 * Runs what a panel or a dialog confirms. A failure is not thrown: its message
 * is kept in `error` for the panel or dialog to show, and the action's own
 * closing of the panel never runs.
 */
export async function RunAction(
  loading: WritableSignal<boolean>,
  error: WritableSignal<string>,
  action: () => Promise<void>
): Promise<void> {
  loading.set(true);
  error.set('');
  try {
    await action();
  } catch (caught) {
    error.set(
      caught instanceof Error && caught.message
        ? caught.message
        : FALLBACK_MESSAGE
    );
  } finally {
    loading.set(false);
  }
}
