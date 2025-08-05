'use client'
import { useTranslations } from 'next-intl'
import { useState } from 'react'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import Cookies from 'js-cookie';
import { login } from "../../../api/auth"
export default function LoginPage() {
    const router = useRouter()
    const token = Cookies.get('token')
    if (token) {
        router.push('/dashboard')
        return
    }
    const t = useTranslations('login')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState(null)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")
        try {
            const res = await login(
                email,
                password
            )
            const { token } = res.data
            const payload = JSON.parse(atob(token.split('.')[1]))
            Cookies.set('token', token)
            Cookies.set('role', payload.role)
            router.push('/dashboard')
        } catch (e) {
            setError(t('error'))
        }
    }


    return (
        <div className="min-h-screen flex justify-center items-center  relative">
            <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md w-96">
                <Image
                    className="mx-auto w-auto"
                    src="/images/logo.png?color=indigo&shade=600"
                    alt="Logo"
                    width={150}
                    height={150}
                />
                <h2 className="text-xl font-bold mb-4">{t('title')}</h2>
                {error && <p className="text-red-500 mb-2">{error}</p>}
                <input
                    type="email"
                    placeholder={t('email')}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border px-3 py-2 rounded mb-3"
                />
                <input
                    type="password"
                    placeholder={t('password')}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full border px-3 py-2 rounded mb-3"
                />
                <button
                    type="submit"
                    className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700"
                >
                    {t('login')}
                </button>
            </form>
        </div>
    )
}
