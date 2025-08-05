'use client'

import { useEffect } from 'react'
import Cookies from 'js-cookie'
import { useRouter } from 'next/navigation'
import { getLang } from '../../libs/locale'

export default function InitSession() {
    const router = useRouter()

    useEffect(() => {

        const COOKIE_LOCALE = 'locale'
        const COOKIE_TOKEN = 'token'
        const supportedLocales = ['en', 'ar']
        const defaultLocale = 'en'

        let locale = Cookies.get(COOKIE_LOCALE)
        if (!locale) {
            locale = getLang()
        }

        const token = Cookies.get('token')
        if (!token) {
            router.push('/login')

        } else {
            try {
                const payload = JSON.parse(atob(token.split('.')[1]))
                const expiry = payload.exp * 1000
                const now = Date.now()

                if (expiry < now) {
                    Cookies.remove(COOKIE_TOKEN)
                    router.push('/login')
                }
            } catch (err) {
                Cookies.remove(COOKIE_TOKEN)
                router.push('/login')
            }
        }
    }, [])

    return <>hello</>
}
