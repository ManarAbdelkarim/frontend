'use client'
import { useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'
import axios from 'axios'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Cookies from 'js-cookie';
import { parseJwt } from '../../../libs/jwt'
import { FaRegTrashAlt, FaEdit, FaRegFilePdf } from "react-icons/fa";
import { deleteAppointment, getAllAppointments } from "../../../api/appointments"
import { getAllStaff } from "../../../api/staff"


export default function Dashboard() {
    const [appointments, setAppointments] = useState([])
    const [error, setError] = useState(null)
    const router = useRouter()
    const t = useTranslations('dashboard')
    const tAdd = useTranslations('addAppointment')
    const [role, setRole] = useState()
    const [user, setUser] = useState({})
    const [showdeleteByIdConfirm, setdeleteByIdConfirm] = useState()
    const [searchField, setSearchField] = useState('')
    const [searchKeyword, setSearchKeyword] = useState()

    const [page, setPage] = useState(1)
    const [totalPages, setTotalPages] = useState(1)
    const [minPrice, setMinPrice] = useState('')
    const [maxPrice, setMaxPrice] = useState('')
    const [date, setDate] = useState('')
    const [time, setTime] = useState('')
    const [paidStatus, setPaidStatus] = useState('')
    const [clear, setClear] = useState(true)
    const [staffList, setStaffList] = useState([])
    const [selectedStaffId, setSelectedStaffId] = useState('')

    const handleDelete = async (id) => {
        const token = Cookies.get('token')
        await deleteAppointment(id, token)
        setAppointments(appointments.filter((a) => a.id !== id))
        setdeleteByIdConfirm()
    }
    const fetchAppointments = async () => {
        const token = Cookies.get('token')
        if (!token) return router.push('/login')
        setRole(Cookies.get('role'))
        const params = new URLSearchParams({
            page: page.toString(),
        })
        if (searchField === 'price') {
            if (minPrice && maxPrice) {
                params.append('minPrice', minPrice)
                params.append('maxPrice', maxPrice)
            }

        }
        else if (searchField === 'dateTime') {
            if (date) params.append('date', date)
            if (time) params.append('time', time)
        }
        else if (searchField === 'paid' && paidStatus) {

            params.append('paid', paidStatus || "true")

        }
        else if (searchField === 'staff' && selectedStaffId) {
            params.append('staffId', selectedStaffId)
        }
        else if (searchKeyword?.trim() !== '') {
            params.append('field', searchField)
            params.append('keyword', searchKeyword)
        }

        try {
            const res = await getAllAppointments(params.toString(), token)

            setAppointments(res.data.data)
            setTotalPages(res.data.pages)
        } catch {
            setError(t('loadingError'))
        }

    }
    const fetchStaff = async () => {
        const token = Cookies.get('token')
        const userInfo = parseJwt(token)
        setUser({ ...userInfo })
        try {
            const params = new URLSearchParams({
                all: true,
            })
            const res = await getAllStaff(params.toString(), token)
            setStaffList(res.data)
        } catch (err) {
            console.error('Error fetching staff', err)
        }
    }

    useEffect(() => {
        fetchStaff()
    }, [setUser])

    useEffect(() => {
        fetchAppointments()
    }, [page, clear])


    return (
        <div className="p-6 max-w-6xl mx-auto">

            <div className="mb-4 flex gap-2 items-center">
                <select
                    value={searchField}
                    onChange={(e) => {
                        const selected = e.target.value
                        setSearchField(selected)
                        setTime('')
                        setDate('')
                        setMaxPrice('')
                        setMinPrice('')
                        setPaidStatus('')
                        setSearchKeyword('')
                    }}
                    className="border px-2 py-1 rounded"
                >
                    <option value="clientName">{t('clientName')}</option>
                    <option value="notes">{t('notes')}</option>
                    <option value="dateTime">{t('dateTime')}</option>
                    <option value="price">{t('price')}</option>
                    <option value="staff">{t('staff')}</option>
                    <option value="paid">{t('paidStatus')}</option>
                </select>

                {searchField === 'price' ? (
                    <>
                        <input
                            type="number"
                            placeholder={t('minPrice')}
                            value={minPrice}
                            onChange={(e) => setMinPrice(e.target.value)}
                            className="border px-2 py-1 rounded w-24"
                        />
                        <span>-</span>
                        <input
                            type="number"
                            placeholder={t('maxPrice')}
                            value={maxPrice}
                            onChange={(e) => setMaxPrice(e.target.value)}
                            className="border px-2 py-1 rounded w-24"
                        />
                    </>
                ) : searchField === 'staff' ? (
                    <select
                        value={selectedStaffId}
                        onChange={(e) => setSelectedStaffId(e.target.value)}
                        className="border px-2 py-1 rounded"
                    >
                        <option value="">{t('selectStaff')}</option>
                        {staffList.map((staff) => (
                            <option key={staff.id} value={staff.id}>
                                {staff.name}
                            </option>
                        ))}
                    </select>
                ) : searchField === 'dateTime' ? (
                    <>
                        <input
                            type="date"
                            placeholder={t('selectDate')}
                            value={date || ''}
                            onChange={(e) =>
                                setDate(e.target.value)
                            }
                            className="w-full border rounded px-3 py-2"
                        />
                        <input
                            type="time"
                            placeholder={t('selectTime')}
                            value={time || ''}
                            onChange={(e) =>
                                setTime(e.target.value)
                            }
                            className="w-full border rounded px-3 py-2"
                        />
                    </>
                ) : searchField === 'paid' ? (
                    <select
                        value={paidStatus}
                        onChange={(e) => setPaidStatus(e.target.value)}
                        className="border px-2 py-1 rounded"
                    >
                        <option value="" selected>{t("selectStatus")}</option>
                        <option value="true">{tAdd('paid')}</option>
                        <option value="false">{tAdd('unpaid')}</option>
                    </select>
                ) : (
                    <input
                        type="text"
                        placeholder={t('searchPlaceholder')}
                        value={searchKeyword}
                        onChange={(e) => setSearchKeyword(e.target.value)}
                        className="border px-2 py-1 rounded"
                    />
                )}

                <button
                    onClick={() => {
                        setPage(1)
                        fetchAppointments()
                    }}
                    className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                >
                    {t('search')}
                </button>
                <button
                    onClick={() => {
                        setTime('')
                        setDate('')
                        setMaxPrice('')
                        setMinPrice('')
                        setPaidStatus('')
                        setSearchKeyword('')
                        fetchAppointments()
                        setSelectedStaffId('')
                        setPage(1)
                        setClear(!clear)
                    }}
                    className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                >
                    {t('clear')}
                </button>
            </div>

            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">{t('title')}</h1>
                <Link
                    href="/add-appointment"
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                    + {t('addAppointment')}
                </Link>
            </div>

            {error && <p className="text-red-500 mb-4">{error}</p>}

            <div className="overflow-x-auto">
                <table className="w-full border text-sm text-center">
                    <thead className="bg-gray-100 text-gray-700 font-semibold">
                        <tr>
                            <th className="p-2 border">#</th>
                            <th className="p-2 border">{t('clientName')}</th>
                            <th className="p-2 border">{t('service')}</th>
                            <th className="p-2 border">{t('staff')}</th>
                            <th className="p-2 border">{t('date')}</th>
                            <th className="p-2 border">{t('time')}</th>
                            <th className="p-2 border">{t('price')}</th>
                            <th className="p-2 border">{tAdd('paid')}</th>
                            <th className="p-2 border">{t('notes')}</th>
                            <th className="p-2 border">{t('Actions')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {appointments.map((appt, i) => (
                            <tr key={appt.id} className="hover:bg-gray-50">
                                <td className="border p-2">{i + 1}</td>
                                <td className="border p-2">{appt.clientName}</td>
                                <td className="border p-2">{appt.service?.name}</td>
                                <td className="border p-2">{appt.staff?.name}</td>
                                <td className="border p-2">{appt.date?.slice(0, 10)}</td>
                                <td className="border p-2">{appt.time}</td>
                                <td className="border p-2">{appt.service?.price} JD</td>
                                <td className={`border p-2 ${appt.paid ? "text-green-600" : "text-red-600"}`}>{appt.paid ? tAdd("paid") : tAdd("unpaid")}</td>

                                <td className="border p-2">{appt.notes}</td>

                                <td className="border p-2">
                                    {role === "ADMIN" || user?.id === appt.staff.id ? (<div className='flex'>
                                        <Link
                                            href={`/dashboard/edit/${appt.id}`}
                                            className="text-blue-600 hover:underline flex-auto justify-items-center"
                                        >
                                            <FaEdit title={t('edit')} />
                                        </Link>
                                        <Link
                                            href={`${process.env.NEXT_PUBLIC_API_URL}/appointments/export/pdf/${appt.id}`}
                                            target="_blank"
                                            className="text-red-400 hover:underline flex-auto justify-items-center"
                                        >
                                            <FaRegFilePdf title={t('downloadPdf')} />
                                        </Link>
                                        <button
                                            onClick={() => setdeleteByIdConfirm(appt.id)}
                                            className="text-red-600 hover:underline flex-auto justify-items-center"
                                        >
                                            <FaRegTrashAlt title={t('delete')} />
                                        </button>
                                    </div>) : ""}

                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className="flex justify-center mt-6 gap-2">
                    {Array.from({ length: totalPages }, (_, i) => (
                        <button
                            key={i}
                            onClick={() => setPage(i + 1)}
                            className={`px-3 py-1 rounded border ${page === i + 1 ? 'bg-blue-600 text-white' : ''}`}
                        >
                            {i + 1}
                        </button>
                    ))}
                </div>
            </div>
            {showdeleteByIdConfirm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center">
                    <div className="bg-white rounded-lg p-6 max-w-sm w-full text-center shadow-xl">
                        <h2 className="text-lg font-semibold mb-4">{t("deleteAppointmentConfirm")}</h2>
                        <div className="flex justify-center gap-4">
                            <button
                                onClick={() => handleDelete(showdeleteByIdConfirm)}
                                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                            >
                                {t("delete")}
                            </button>
                            <button
                                onClick={() => setdeleteByIdConfirm()}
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

