import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SdkPreferenceService } from '../../services/sdk-preference';
import { CodeSnippet, CodeTab } from './code-snippet';

const TABS: CodeTab[] = [
  { id: 'curl', label: 'cURL', code: 'curl https://api.example.com' },
  { id: 'node', label: 'Node.js', code: 'await zoneless.customers.list();' },
  { id: 'php', label: 'PHP', code: '$client->customers->all();' },
];

describe('CodeSnippet', () => {
  let fixture: ComponentFixture<CodeSnippet>;

  function Render(tabs: CodeTab[]): HTMLElement {
    fixture = TestBed.createComponent(CodeSnippet);
    fixture.componentInstance.tabs = tabs;
    fixture.detectChanges();
    return fixture.nativeElement;
  }

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ imports: [CodeSnippet] });
  });

  it('offers every language of the example in one picker', () => {
    const element = Render(TABS);

    const options = [...element.querySelectorAll('option')];
    expect(options.map((option) => option.textContent?.trim())).toEqual([
      'cURL',
      'Node.js',
      'PHP',
    ]);
    expect(element.querySelectorAll('select')).toHaveLength(1);
  });

  it('shows the language of the reader, and its code', () => {
    const element = Render(TABS);

    const select = element.querySelector('select') as HTMLSelectElement;
    expect(select.value).toBe('node');
    expect(element.querySelector('code')?.textContent).toContain(
      'zoneless.customers.list()'
    );
  });

  it('shows the code of the language that is picked, in every snippet', () => {
    const element = Render(TABS);
    const select = element.querySelector('select') as HTMLSelectElement;

    select.value = 'php';
    select.dispatchEvent(new Event('change'));
    fixture.detectChanges();

    expect(element.querySelector('code')?.textContent).toContain(
      '$client->customers->all()'
    );
    expect(TestBed.inject(SdkPreferenceService).GetPreference()).toBe('php');
    expect(Render(TABS).querySelector<HTMLSelectElement>('select')?.value).toBe(
      'php'
    );
  });

  it('falls back to the first language when the example lacks the one picked', () => {
    TestBed.inject(SdkPreferenceService).SetPreference('php');

    const element = Render(TABS.slice(0, 2));

    expect(element.querySelector<HTMLSelectElement>('select')?.value).toBe(
      'curl'
    );
  });

  it('names the language of an example that has one, with nothing to pick', () => {
    const element = Render([{ id: 'bash', label: 'Bash', code: 'npm ci' }]);

    expect(element.querySelector('select')).toBeNull();
    expect(element.querySelector('.code-language-label')?.textContent).toBe(
      'Bash'
    );
  });
});
