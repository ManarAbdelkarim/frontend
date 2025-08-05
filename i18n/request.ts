import { getRequestConfig } from 'next-intl/server';
import { getLang } from '../libs/locale';

export default getRequestConfig(async () => {


    const fullLanguage = getLang()
    const locale = fullLanguage ? fullLanguage.split('-')[0] : "en"

    return {
        locale,
        messages: (await import(`../messages/${locale}.json`)).default
    };
});