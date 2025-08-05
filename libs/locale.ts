import Cookies from 'js-cookie';
import { defaultLocale, Locale } from '../i18n/config';
export const getLang = () => {
    const COOKIE_NAME = 'locale'
    const supportedLocales = ['en', 'ar']

    if (typeof window === 'undefined') {
        return defaultLocale
    }

    let locale = Cookies.get(COOKIE_NAME)

    if (!locale) {
        let browserLocale =
            navigator.languages?.[0] || navigator.language || defaultLocale

        locale = browserLocale.split('-')[0]

        if (!supportedLocales.includes(locale)) {
            locale = defaultLocale
        }

        Cookies.set(COOKIE_NAME, locale, { path: '/', expires: 7 })
    }

    return locale
}
export const setLang = (newLocale: Locale) => {
    const COOKIE_NAME = 'lang';
    Cookies.set(COOKIE_NAME, newLocale, { expires: 7 });
};