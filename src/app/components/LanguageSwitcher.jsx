'use client'
import { usePathname, useRouter } from 'next/navigation'

export default function LanguageSwitcher() {
    const pathname = usePathname()
    const router = useRouter()

    const switchLocale = () => {
        const newLocale = pathname.startsWith('/en') ? 'ar' : 'en'
        const newPath = pathname.replace(/^\/(en|ar)/, `/${newLocale}`)
        router.push(newPath)
    }

    return (
        <button
            onClick={switchLocale}
            className="absolute top-4 right-4 bg-gray-200 text-sm px-3 py-1 rounded hover:bg-gray-300"
        >
            🌐 Switch Language
        </button>
    )
}
