import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
} from '@angular/core';
import type { PlatformSigner } from '../../util/platform-signer';

/** The part of a dialog where a person chooses how to sign as the platform. */
@Component({
  selector: 'app-platform-signer',
  templateUrl: './platform-signer.component.html',
  styleUrl: './platform-signer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlatformSignerComponent {
  readonly signer = input.required<PlatformSigner>();
  /** What is signed for, such as `payout`. */
  readonly noun = input.required<string>();
  readonly disabled = input(false);

  readonly walletLabel = computed(() => {
    const address = this.signer().walletAddress();
    return address ? `${address.slice(0, 6)}…${address.slice(-6)}` : '';
  });

  OnPrivateKeyInput(event: Event): void {
    this.signer().SetPrivateKey((event.target as HTMLInputElement).value);
  }
}
