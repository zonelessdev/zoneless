import { TestBed } from '@angular/core/testing';
import { PanelMetadataComponent } from './panel-metadata.component';

describe('The metadata of the object a side panel shows', () => {
  function Render(
    metadata: Record<string, string> | null,
    hide: string[] = []
  ): HTMLElement {
    const fixture = TestBed.createComponent(PanelMetadataComponent);
    fixture.componentRef.setInput('metadata', metadata);
    fixture.componentRef.setInput('hide', hide);
    fixture.detectChanges();
    return fixture.nativeElement;
  }

  function Rows(element: HTMLElement): string[] {
    return Array.from(element.querySelectorAll('.panel-row')).map((row) =>
      Array.from(row.children)
        .map((part) => (part.textContent ?? '').trim())
        .join(': ')
    );
  }

  it('lists each key with its value', () => {
    expect(Rows(Render({ order: '6735', tier: 'gold' }))).toEqual([
      'order: 6735',
      'tier: gold',
    ]);
  });

  it('leaves out the keys the panel shows elsewhere', () => {
    const element = Render({ network: 'solana', order: '6735' }, ['network']);

    expect(Rows(element)).toEqual(['order: 6735']);
  });

  it.each([
    ['has no metadata', null, []],
    ['has only keys that are left out', { network: 'solana' }, ['network']],
  ])('shows nothing of an object that %s', (_, metadata, hide) => {
    expect(Render(metadata, hide).children).toHaveLength(0);
  });
});
