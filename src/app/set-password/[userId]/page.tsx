'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import axios from 'axios';
import { useParams } from 'next/navigation';
import Cookies from 'js-cookie';
import { setPassword } from '../../../../api/auth'
const setPasswordApi = setPassword
export default function SetPassword() {
    const t = useTranslations('auth');
    const router = useRouter();
    const params = useParams();
    const userId = params.userId;
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: any) => {
        e.preventDefault();
        setLoading(true);
        try {
            await setPasswordApi(String(userId), password);
            Cookies.remove('token')
            Cookies.remove('role')
            router.push('/login')
        } catch (err) {
            alert(t('errorSettingPassword'));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-md mx-auto mt-10">
            <h1 className="text-2xl font-bold mb-4">{t('setPassword')}</h1>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block mb-1">{t('newPassword')}</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="w-full border rounded px-3 py-2"
                    />
                </div>
                <button
                    type="submit"
                    disabled={loading}
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                    {loading ? t('loading') : t('submit')}
                </button>
            </form>
        </div>
    );
}
