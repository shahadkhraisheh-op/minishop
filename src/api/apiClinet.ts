const BASE_URL = "https://dummyjson.com";

export function get<T>(
  endpoint: string,
  signal?: AbortSignal,
  errorMessage: string = "API request failed.",
): Promise<T> {
  return fetch(`${BASE_URL}${endpoint}`, {
    method: "GET",
    signal,
  }).then((response) => {
    if (!response.ok) {
      throw new Error(errorMessage);
    }

    return response.json() as Promise<T>;
  });
}
