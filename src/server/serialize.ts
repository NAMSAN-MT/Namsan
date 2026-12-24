export const serialize = <T>(v: T): T =>
  JSON.parse(
    JSON.stringify(v, (_k, val: unknown) => (val === undefined ? null : val)),
  ) as T;
