export type DynamicSourceResult<T> =
  | { status: "available"; value: T; retrievedAt: string; sourceUrl: string }
  | { status: "unavailable"; reason: string };

export type DynamicKnowledgeProvider<TRequest, TValue> = (
  request: TRequest,
) => Promise<DynamicSourceResult<TValue>>;
