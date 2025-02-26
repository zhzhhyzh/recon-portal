export function setLocaleCookie(locale: string) {
  document.cookie = `NEXT_LOCALE=${locale}; path=/; expires=Fri, 31 Dec 9999 23:59:59 GMT`;
}

export function deleteLocaleCookie() {
  document.cookie = `NEXT_LOCALE=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT"`;
}