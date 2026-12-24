import { assets } from '@/assets/manifest';
import { getDictionary } from '@/i18n/get-dictionary';
import { getContactLinks } from '@/lib/contact-links';
import { ResponsiveImage } from '@/components/media/responsive-image';
import { HeaderNavigation } from './header-navigation';
import type { Locale } from '@/types/locale';
export function Header({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  return (
    <HeaderNavigation
      locale={locale}
      labels={{
        nav: d.nav,
        navigation: d.navigation,
        language: d.language,
        open: d.ui.openMenu,
        close: d.ui.closeMenu,
        contactUs: d.ui.contactUs,
        telephone: d.ui.telephone,
        whatsapp: d.ui.whatsapp,
        telephoneFallback: d.ui.telephoneFallback,
        whatsappFallback: d.ui.whatsappFallback,
      }}
      contacts={getContactLinks(locale)}
      logo={
        <ResponsiveImage asset={assets.logo} locale={locale} sizes="128px" />
      }
    />
  );
}
