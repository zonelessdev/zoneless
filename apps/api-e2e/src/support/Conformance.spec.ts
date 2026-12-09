import { Eventually } from './Conformance';

describe('Eventually', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  const Counter = () => {
    let reads = 0;
    return async () => ++reads;
  };

  it('reads until what it reads is ready', async () => {
    const reading = Eventually(Counter(), (reads) => reads === 3);
    await jest.runAllTimersAsync();

    expect(await reading).toBe(3);
  });

  it('gives back the tenth reading of what is never ready', async () => {
    const reading = Eventually(Counter(), () => false);
    await jest.runAllTimersAsync();

    expect(await reading).toBe(10);
  });
});
