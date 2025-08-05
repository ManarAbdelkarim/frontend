'use client'

import { useParams, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import axios from 'axios'
import { useTranslations } from 'next-intl'
import Cookies from 'js-cookie'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { updateAppointment, getAppointmentById } from '../../../../../api/appointments'
import { getAllServices } from '../../../../../api/services'


export default function EditAppointment() {
    const { id } = useParams()
    const router = useRouter()
    const t = useTranslations('editAppointment')
    const tAdd = useTranslations('addAppointment')

    const [services, setServices] = useState([])
    const [error, setError] = useState(null)

    const formik = useFormik({
        initialValues: {
            clientName: '',
            date: '',
            time: '',
            serviceId: '',
            notes: '',
            paid: 'false',
        },
        validationSchema: Yup.object({
            clientName: Yup.string().required(t('validation.clientName')),
            date: Yup.string().required(t('validation.date')),
            time: Yup.string().required(t('validation.time')),
            serviceId: Yup.string().required(t('validation.serviceId')),
            paid: Yup.string().required(tAdd('validation.paid')),
        }),
        onSubmit: async (values) => {
            const token = Cookies.get('token')
            if (!token) return router.push('/login')

            const formData = {
                ...values,
                serviceId: Number(values.serviceId),
                paid: values.paid === 'true',
            }

            try {
                await updateAppointment(id, formData, token)
                router.push('/dashboard')
            } catch {
                setError(t('error'))
            }
        }
    })

    useEffect(() => {
        const token = Cookies.get('token')
        if (!token) return router.push('/login')

        getAppointmentById(id, token).then((res) => {
            const { clientName, date, time, serviceId, notes, paid } = res.data
            formik.setValues({
                clientName,
                date: date.slice(0, 10),
                time,
                serviceId: serviceId.toString(),
                notes: notes || '',
                paid: String(paid)
            })
        }).catch(() => setError(t('error')))

        getAllServices(token).then(res => setServices(res.data))
    }, [id])

    return (
        <div className="max-w-xl mx-auto p-6 bg-white">
            <h2 className="text-xl font-bold mb-4">{t('title')}</h2>
            {error && <p className="text-red-500 mb-4">{error}</p>}
            <form onSubmit={formik.handleSubmit} className="space-y-4 ">
                <input
                    type="text"
                    placeholder={t('clientName')}
                    name="clientName"
                    value={formik.values.clientName}
                    onChange={formik.handleChange}
                    className="w-full border rounded px-3 py-2"
                />
                <input
                    type="date"
                    placeholder={t('selectDate')}
                    name="date"
                    value={formik.values.date}
                    onChange={formik.handleChange}
                    className="w-full border rounded px-3 py-2"
                />
                <input
                    type="time"
                    placeholder={t('selectTime')}
                    name="time"
                    value={formik.values.time}
                    onChange={formik.handleChange}
                    className="w-full border rounded px-3 py-2"
                />
                <select
                    name="serviceId"
                    value={formik.values.serviceId}
                    onChange={formik.handleChange}
                    className="w-full border rounded px-3 py-2"
                >
                    <option value="">{t('selectService')}</option>
                    {services.map((srv) => (
                        <option key={srv.id} value={srv.id}>{srv.name}</option>
                    ))}
                </select>

                <div>
                    <label className="block mb-1">{tAdd('paid')}</label>
                    <select
                        name="paid"
                        onChange={formik.handleChange}
                        value={formik.values.paid}
                        className="w-full border px-3 py-2 rounded"
                    >
                        <option value="false">{tAdd('unpaid')}</option>
                        <option value="true">{tAdd('paid')}</option>
                    </select>
                    {formik.errors.paid && <p className="text-red-500 text-sm">{formik.errors.paid}</p>}
                </div>

                <textarea
                    placeholder={t('notes')}
                    name="notes"
                    value={formik.values.notes}
                    onChange={formik.handleChange}
                    className="w-full border rounded px-3 py-2"
                ></textarea>

                <button
                    type="submit"
                    className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700"
                    disabled={formik.isSubmitting}
                >
                    {t('save')}
                </button>
            </form>
        </div>
    )
}
