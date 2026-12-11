import { TestBed } from '@angular/core/testing';
import { MetadataSectionComponent } from './metadata-section.component';

describe('The metadata of an object on the page of its details', () => {
  function Render(metadata: Record<string, string> | null | undefined) {
    const fixture = TestBed.createComponent(MetadataSectionComponent);
    fixture.componentRef.setInput('metadata', metadata);
    fixture.detectChanges();
    return fixture;
  }

  function Entries(element: HTMLElement): string[] {
    return Array.from(element.querySelectorAll('.bolded')).map(
      (key) =>
        `${key.textContent?.trim()}: ${key.nextElementSibling?.textContent?.trim()}`
    );
  }

  function Placeholder(element: HTMLElement): string | undefined {
    return element.querySelector('.dashed-placeholder')?.textContent?.trim();
  }

  it('lists each key with its value', () => {
    const element = Render({ order: '6735', tier: 'gold' }).nativeElement;

    expect(Entries(element)).toEqual(['order: 6735', 'tier: gold']);
    expect(Placeholder(element)).toBeUndefined();
  });

  it.each([[{}], [null], [undefined]])(
    'says there is none for %p',
    (metadata) => {
      const element = Render(metadata).nativeElement;

      expect(Entries(element)).toEqual([]);
      expect(Placeholder(element)).toBe('No metadata');
    }
  );

  it('asks to be edited when its button is pressed', () => {
    const fixture = Render({ order: '6735' });
    const edited = jest.fn();
    fixture.componentInstance.edit.subscribe(edited);

    fixture.nativeElement.querySelector('button').click();

    expect(edited).toHaveBeenCalledTimes(1);
  });
});
