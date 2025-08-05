import {getRequestConfig} from 'next-intl/server';
import {cookies} from "next/headers";

export default getRequestConfig(async () => {
    // Provide a static locale, fetch a user setting,
    // read from `cookies()`, `headers()`, etc.
    const cookie = await cookies();

    const locale =  cookie.get('lang')?.value ?? 'en';

    return {
        locale,
        messages: (await import((`../../public/locales/${locale}.json`))).default
    };
});