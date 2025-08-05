'use client'
import { useEffect, useState } from 'react'
import axios from 'axios'
import { useTranslations } from 'next-intl'
import Cookies from 'js-cookie';
import Link from 'next/link'
import { FaRegTrashAlt, FaEdit, FaTrashRestore } from "react-icons/fa";

export default function StaffPage() {
    const [staff, setStaff] = useState([])
    const [error, setError] = useState(null)
    const [showDeleteStaffById, setShowDeleteStaffById] = useState()
    const t = useTranslations('staff')

    const handleDelete = async (id) => {
        const token = Cookies.get('token');
        await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/staff/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        setStaff(staff.map((s) => s.id === id ? { ...s, isDeleted: true } : s));
        setShowDeleteStaffById()
    };

    const handleRestore = async (id) => {
        const token = Cookies.get('token');
        await axios.put(`${process.env.NEXT_PUBLIC_API_URL}/staff/restore`, { id }, {
            headers: { Authorization: `Bearer ${token}` }
        });
        setStaff(staff.map((s) => s.id === id ? { ...s, isDeleted: false } : s));
    };

    useEffect(() => {
        const role = Cookies.get('role')
        if (role !== 'ADMIN') {
            router.push('/dashboard')
        }
        const token = Cookies.get('token')
        axios.get(`${process.env.NEXT_PUBLIC_API_URL}/staff?all=true`, {
            headers: { Authorization: `Bearer ${token}` }
        })
            .then((res) => setStaff(res.data))
            .catch(() => setError('Failed to load staff'));
    }, [setStaff])




    return (
        <div className="max-w-4xl mx-auto p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">{t('title')}</h1>
                <Link href="/staff/add-staff" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                    {t('addUser')}
                </Link>
            </div>


            {error && <p className="text-red-500">{error}</p>}
            <table className="w-full border text-sm text-center">
                <thead className="bg-gray-100 text-gray-700 font-semibold">
                    <tr>
                        <th className="p-2 border">{t('name')}</th>
                        <th className="p-2 border">{t('email')}</th>
                        <th className="p-2 border">{t('actions')}</th>
                    </tr>
                </thead>
                <tbody>
                    {staff.map((member) => (
                        <tr key={member.id} className="hover:bg-gray-50">
                            <td className="border p-2">{member.name || '(N/A)'}</td>
                            <td className="border p-2">{member.email}</td>
                            <td className="border p-2 ">
                                {member.isDeleted ? (
                                    <button
                                        onClick={() => handleRestore(member.id)}
                                        className="text-green-600 hover:underline"
                                    >
                                        <FaTrashRestore title={t('restore')} />
                                    </button>
                                ) : (
                                    <div className='flex'>
                                        <Link
                                            href={`/dashboard/staff/edit/${member.id}`}
                                            className="text-blue-600 hover:underline flex-auto justify-items-center"
                                        >
                                            <FaEdit title={t('edit')} />
                                        </Link>
                                        <button
                                            onClick={() => {
                                                setShowDeleteStaffById(member.id)

                                            }}
                                            className="text-red-600 hover:underline flex-auto justify-items-center"
                                        >
                                            <FaRegTrashAlt title={t('delete')} />
                                        </button>
                                    </div>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table >
            {showDeleteStaffById && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center">
                    <div className="bg-white rounded-lg p-6 max-w-sm w-full text-center shadow-xl">
                        <h2 className="text-lg font-semibold mb-4">{t("deleteServiceConfirm")}</h2>
                        <div className="flex justify-center gap-4">
                            <button
                                onClick={() => handleDelete(showDeleteStaffById)}
                                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                            >
                                {t("delete")}
                            </button>
                            <button
                                onClick={() => setShowDeleteStaffById()}
                                className="bg-gray-200 px-4 py-2 rounded hover:bg-gray-300"
                            >
                                {t("cancel")}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div >
    )
}
