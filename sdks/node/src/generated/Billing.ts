// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run node-sdk:generate` after the spec changes.

import type { BillingMonitorStatus, BillingRun } from '@zoneless/shared-types';
import type { RequestExtraOptions } from '../HttpClient';
import { BaseResource, type NoParameters } from '../resources/Base';
import type { RunBillingForPlatformInput } from './Inputs';

export class Billing extends BaseResource {
  /**
   * Runs one billing pass for the authenticated platform: retries open subscription invoices that are due for another attempt, then creates and collects cycle invoices for subscriptions whose current period has ended. Schedule this endpoint from your host, for example with cron.
   *
   * @see https://docs.zoneless.com/billing/run_for_platform
   */
  runForPlatform(options?: RequestExtraOptions): Promise<BillingRun>;
  runForPlatform(
    params?: RunBillingForPlatformInput,
    options?: RequestExtraOptions
  ): Promise<BillingRun>;
  runForPlatform(
    params?: object,
    options?: RequestExtraOptions
  ): Promise<BillingRun> {
    return this.Send<BillingRun>(
      'POST',
      `/billing/run_for_platform`,
      params,
      options
    );
  }

  /**
   * Returns whether the optional in-process billing monitor is enabled and running on this API instance, along with its poll interval.
   *
   * @see https://docs.zoneless.com/billing/monitor-status
   */
  monitorStatus(options?: RequestExtraOptions): Promise<BillingMonitorStatus>;
  monitorStatus(
    params?: NoParameters,
    options?: RequestExtraOptions
  ): Promise<BillingMonitorStatus>;
  monitorStatus(
    params?: object,
    options?: RequestExtraOptions
  ): Promise<BillingMonitorStatus> {
    return this.Send<BillingMonitorStatus>(
      'GET',
      `/billing/monitor/status`,
      params,
      options
    );
  }
}
