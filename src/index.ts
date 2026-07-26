/** Returns a predicate with the original boolean result inverted. */
export function negate<TArguments extends readonly unknown[]>(
  predicate: (...arguments_: TArguments) => boolean,
): (...arguments_: TArguments) => boolean {
  return (...arguments_) => !predicate(...arguments_);
}
