import { sayHello } from '@Helpers/ns_helper';

describe('ns_helper', () => {
  it('greets with a default name', () => {
    expect(sayHello()).toBe('Hello World!');
  });

  it('greets with a provided name', () => {
    expect(sayHello('Imran')).toBe('Hello Imran!');
  });
});
