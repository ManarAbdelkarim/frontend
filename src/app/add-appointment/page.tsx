'use client'

import { useTranslations } from 'next-intl'
import { useFormik } from 'formik'
import { useRouter } from 'next/navigation'
import * as Yup from 'yup'
import axios from 'axios'
import Cookies from 'js-cookie'
import { useEffect, useState } from 'react'
import { getAllServices } from '../../../api/services'
import { createAppointment } from '../../../api/appointments'

export default function AddAppointment() {
    const t = useTranslations('addAppointment')
    const router = useRouter()
    const [services, setServices] = useState<any[]>([])

    useEffect(() => {
        const token = Cookies.get('token')
        if (!token) {
            router.push('/login')
            return
        }

        getAllServices(token).then(res => setServices(res.data))
            .catch(err => console.error("Error loading services", err))
    }, [])


    const formik = useFormik({
        initialValues: {
            clientName: '',
            date: '',
            time: '',
            serviceId: '',
            notes: '',
            paid: 'false'
        },
        validationSchema: Yup.object({
            clientName: Yup.string().required(t('validation.clientName')),
            date: Yup.string().required(t('validation.date')),
            time: Yup.string().required(t('validation.time')),
            serviceId: Yup.string().required(t('validation.serviceId')),
            paid: Yup.string().required(t('validation.paid')),

        }),
        onSubmit: async (values, { setSubmitting, setErrors }) => {
            const token = Cookies.get('token')
            if (!token) return router.push('/login')
            const formData = {
                ...values,
                serviceId: Number(values.serviceId),
                paid: values.paid === 'true'
            }
            try {
                await createAppointment(formData, token)
                router.push('/dashboard')
            } catch (err: any) {
                console.error("Error creating appointment:", err)
                setErrors({ clientName: t('error.generic') })
            } finally {
                setSubmitting(false)
            }
        }
    })

    return (
        <div className="min-h-screen flex justify-center items-center relative">


            <form onSubmit={formik.handleSubmit} className="bg-white p-6 rounded shadow-md w-96 space-y-6">
                <h1 className="text-2xl font-bold mb-4">{t('title')}</h1>
                <div>
                    <label className="block mb-1">{t('clientName')}</label>
                    <input
                        name="clientName"
                        type="text"
                        onChange={formik.handleChange}
                        value={formik.values.clientName}
                        className="w-full border px-3 py-2 rounded"
                    />
                    {formik.errors.clientName && <p className="text-red-500 text-sm">{formik.errors.clientName}</p>}
                </div>

                <div>
                    <label className="block mb-1">{t('date')}</label>
                    <input
                        name="date"
                        type="date"
                        onChange={formik.handleChange}
                        value={formik.values.date}
                        className="w-full border px-3 py-2 rounded"
                    />
                    {formik.errors.date && <p className="text-red-500 text-sm">{formik.errors.date}</p>}
                </div>

                <div>
                    <label className="block mb-1">{t('time')}</label>
                    <input
                        name="time"
                        type="time"
                        onChange={formik.handleChange}
                        value={formik.values.time}
                        className="w-full border px-3 py-2 rounded"
                    />
                    {formik.errors.time && <p className="text-red-500 text-sm">{formik.errors.time}</p>}
                </div>

                <div>
                    <label className="block mb-1">{t('service')}</label>
                    <select
                        name="serviceId"
                        onChange={formik.handleChange}
                        value={formik.values.serviceId}
                        className="w-full border px-3 py-2 rounded"
                    >
                        <option value="">{t('selectService')}</option>
                        {services.map(service => (
                            <option key={service.id} value={service.id}>{service.name}</option>
                        ))}
                    </select>
                    {formik.errors.serviceId && <p className="text-red-500 text-sm">{formik.errors.serviceId}</p>}
                </div>
                <div>
                    <label className="block mb-1">{t('paid')}</label>
                    <select
                        name="paid"
                        onChange={formik.handleChange}
                        value={formik.values.paid}
                        className="w-full border px-3 py-2 rounded"
                    >
                        <option value="false">{t('unpaid')}</option>
                        <option value="true">{t('paid')}</option>
                    </select>
                    {formik.errors.paid && <p className="text-red-500 text-sm">{formik.errors.paid}</p>}
                </div>

                <div>
                    <label className="block mb-1">{t('notes')}</label>
                    <textarea
                        name="notes"
                        onChange={formik.handleChange}
                        value={formik.values.notes}
                        className="w-full border px-3 py-2 rounded"
                    />
                </div>

                <button
                    type="submit"
                    disabled={formik.isSubmitting}
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                    {t('submit')}
                </button>
            </form>
        </div>
    )
}
