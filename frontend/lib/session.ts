export const sessionTokenKey = "spezia-token";

export function readSessionToken() {
  if (typeof window === "undefined") {
    return "";
  }
  return sessionStorage.getItem(sessionTokenKey) ?? "";
}
