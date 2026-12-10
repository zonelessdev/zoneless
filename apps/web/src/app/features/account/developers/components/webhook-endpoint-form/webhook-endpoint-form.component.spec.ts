import { WebhookEndpoint } from '@zoneless/shared-types';
import { WebhookEndpointFormComponent } from './webhook-endpoint-form.component';

describe('WebhookEndpointFormComponent', () => {
  it('should leave out of an endpoint being edited the event types it does not offer', () => {
    const form = new WebhookEndpointFormComponent();
    form.mode = 'edit';
    form.endpoint = {
      url: 'https://example.com/hooks',
      status: 'enabled',
      enabled_events: ['charge.succeeded', 'event.that_was_removed'],
    } as WebhookEndpoint;

    form.InitializeForm();

    expect([...form.selectedEvents()]).toEqual(['charge.succeeded']);
  });
});
