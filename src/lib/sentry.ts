/** Suivi des erreurs du site web. L'application de bureau ne le charge pas : rien n'en sort. */
export function startSentry() {
  if ("__TAURI_INTERNALS__" in window || !location.hostname.endsWith(".vercel.app")) return;
  Object.assign(window, {
    sentryOnLoad: () =>
      (window as unknown as { Sentry: { init(options: object): void } }).Sentry.init({
        dataCollection: { userInfo: false, cookies: false, httpHeaders: false, httpBodies: [], urlQueryParams: false },
      }),
  });
  const script = document.createElement("script");
  script.src = "https://js-de.sentry-cdn.com/fd8dbfeb9c02d094e065caafac971360.min.js";
  script.crossOrigin = "anonymous";
  document.head.append(script);
}
