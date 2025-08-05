'use client'

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import axios from 'axios';
import Cookies from 'js-cookie'

export default function AddStaff() {
    const t = useTranslations('staff');
    const router = useRouter();
    const [form, setForm] = useState({
        name: '',
        email: '',
        role: 'STAFF'
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e: any) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: any) => {
        e.preventDefault();
        setLoading(true);
        try {
            const token = Cookies.get('token')
            if (!token) return router.push('/login')

            await axios.post(process.env.NEXT_PUBLIC_API_URL + '/staff', form, {
                headers: { Authorization: `Bearer ${token}` },
                withCredentials: true
            })
            router.push('/staff');
        } catch (err) {
            alert(t('errorCreatingUser'));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-md mx-auto mt-10">
            <h1 className="text-2xl font-bold mb-4">{t('addStaff')}</h1>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block mb-1">{t('name')}</label>
                    <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        className="w-full border rounded px-3 py-2"
                    />
                </div>
                <div>
                    <label className="block mb-1">{t('email')}</label>
                    <input
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        className="w-full border rounded px-3 py-2"
                    />
                </div>
                <div>
                    <label className="block mb-1">{t('role')}</label>
                    <select
                        name="role"
                        value={form.role}
                        onChange={handleChange}
                        className="w-full border rounded px-3 py-2"
                    >
                        <option value="ADMIN">{t('admin')}</option>
                        <option value="STAFF">{t('staff')}</option>
                    </select>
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