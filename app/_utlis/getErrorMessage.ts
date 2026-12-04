export function getErrorMessage(error: any): string {
  const fallback = "Something went wrong. Please try again.";

  if (typeof error?.status !== "number" || error.status >= 500) return fallback;

  if (typeof error.data === "string") return error.data || fallback;

  return error.data?.message ?? error.data?.title ?? fallback;
}