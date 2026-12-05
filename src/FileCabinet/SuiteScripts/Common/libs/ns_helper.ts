/**
 * @NApiVersion 2.1
 * @NModuleScope SameAccount
 */

/**
 * Returns a friendly greeting.
 *
 * @param name Optional name to greet. Defaults to "World".
 * @returns The greeting string.
 */
export function sayHello(name?: string): string {
  return `Hello ${name ?? 'World'}!`;
}
