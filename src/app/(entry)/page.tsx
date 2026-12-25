import { defaultLocale, locales, localeLabels } from '@/i18n/config';
import { explicitLocaleStorageKey } from '@/i18n/locale-preference';
import { route } from '@/lib/routes';

const destinations = Object.fromEntries(
  locales.map((locale) => [locale, route(locale)]),
);

// This small inline script runs while the static root document is parsed.
// Localized pages do not contain it, so direct links never redirect.
const redirectScript = [
  '(function () {',
  'var destinations = ' + JSON.stringify(destinations) + ';',
  'var storageKey = ' + JSON.stringify(explicitLocaleStorageKey) + ';',
  'var stored = null;',
  'try { stored = localStorage.getItem(storageKey); } catch {}',
  'var selected = stored === "id" || stored === "en" || stored === "zh-cn" ? stored : null;',
  'function supported(value) {',
  '  if (typeof value !== "string") return null;',
  '  var parts = value.toLowerCase().replace(/_/g, "-").split("-");',
  '  if (parts[0] === "id" || parts[0] === "en") return parts[0];',
  '  if (parts[0] !== "zh") return null;',
  '  if (parts.length === 1 || parts.includes("hans") || parts[1] === "cn" || parts[1] === "sg" || parts[1] === "my") return "zh-cn";',
  '  return null;',
  '}',
  'if (!selected && navigator.languages) {',
  '  for (var language of navigator.languages) {',
  '    selected = supported(language);',
  '    if (selected) break;',
  '  }',
  '}',
  'if (!selected) selected = supported(navigator.language);',
  'location.replace(destinations[selected || ' +
    JSON.stringify(defaultLocale) +
    ']);',
  '})();',
].join('\n');

export default function LanguageEntry() {
  return (
    <main
      style={{
        maxWidth: 520,
        margin: '10vh auto',
        padding: '0 20px',
        fontFamily: 'sans-serif',
      }}
    >
      <script dangerouslySetInnerHTML={{ __html: redirectScript }} />
      <noscript>
        <p>Choose a language to continue:</p>
        <nav aria-label="Choose a language">
          {locales.map((locale) => (
            <a
              key={locale}
              href={route(locale)}
              lang={locale}
              hrefLang={locale}
              style={{ display: 'block', padding: '12px 0' }}
            >
              {localeLabels[locale]}
            </a>
          ))}
        </nav>
      </noscript>
    </main>
  );
}
