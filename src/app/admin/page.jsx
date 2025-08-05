'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import Cookies from 'js-cookie';

export default function AdminPage() {
    const router = useRouter()
    const t = useTranslations('admin')

    useEffect(() => {
        const role = Cookies.get('role')
        if (role !== 'ADMIN') router.push('/dashboard')
    }, [])

    return (
        <div className="max-w-4xl mx-auto p-6">
            <h1 className="text-2xl font-bold mb-6">{t('title')}</h1>

            <div className="grid grid-cols-2 gap-4">
                <a href="/dashboard" className="bg-blue-100 p-4 rounded hover:bg-blue-200">
                    📋 {t('appointments')}
                </a>
                <a href="/services" className="bg-purple-100 p-4 rounded hover:bg-purple-200">
                    💅 {t('services')}
                </a>
                <a href="/staff" className="bg-green-100 p-4 rounded hover:bg-green-200">
                    👥 {t('staff')}
                </a>
                <a
                    href={process.env.NEXT_PUBLIC_API_URL + "/appointments/export/pdf"}
                    target="_blank"
                    className="bg-red-100 p-4 rounded hover:bg-red-200"
                >
                    📄 {t('downloadPdf')}
                </a>
            </div>
        </div>
    )
}
