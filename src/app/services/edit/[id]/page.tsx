'use client'

import { useEffect, useState } from 'react'
import { useFormik } from 'formik'
import { useParams, useRouter } from 'next/navigation'
import * as Yup from 'yup'
import axios from 'axios'
import Cookies from 'js-cookie'
import { useTranslations } from 'next-intl'
import { useDispatch } from 'react-redux'
import { setServices, fetchServices } from '../../../../../store/slices/servicesSlice'
import { getServiceById } from "../../../../../api/services"
export default function EditService() {
    const t = useTranslations('services')
    const vt = useTranslations("validation")
    const router = useRouter()
    const { id } = useParams()
    const dispatch = useDispatch()
    const serviceId = id
    const [initialValues, setInitialValues] = useState({
        name: '',
        price: '',
        duration: '',
        description: ''
    })

    useEffect(() => {
        const token = Cookies.get('token')
        if (!token) return router.push('/login')
        if (serviceId) {
            getServiceById(serviceId as string, token).then(res => {
                const { name, price, duration, description } = res.data
                setInitialValues({
                    name,
                    price: price.toString(),
                    duration: duration.toString(),
                    description: description || ''
                })
            })
                .catch(err => {
                    console.error("Error fetching service", err)
                    router.push('/services')
                })
        }
    }, [serviceId])

    const formik = useFormik({
        enableReinitialize: true,
        initialValues,
        validationSchema: Yup.object({
            name: Yup.string().required(vt('name')),
            price: Yup.number().required(vt('price')),
            duration: Yup.number().required(vt('duration')),
        }),
        onSubmit: async (values, { setSubmitting, setErrors }) => {
            const token = Cookies.get('token')
            if (!token) return router.push('/login')

            const formData = {
                ...values,
                price: parseFloat(values.price),
                duration: parseFloat(values.duration)
            }
            try {
                await getServiceById(serviceId as string, token).then(() => {
                    const newServicesList: any = dispatch(fetchServices(token))?.payload
                    dispatch(setServices(newServicesList))
                })
                router.push('/services')
            } catch (err) {
                console.error("Error updating service", err)
                setErrors({ name: t('error.generic') })
            } finally {
                setSubmitting(false)
            }
        }
    })

    return (
        <div className="min-h-screen flex justify-center items-center">
            <form onSubmit={formik.handleSubmit} className="bg-white p-6 rounded shadow-md w-96 space-y-6">
                <h1 className="text-2xl font-bold mb-4">{t('title')}</h1>
                <div>
                    <label className="block mb-1">{t('name')}</label>
                    <input
                        name="name"
                        type="text"
                        onChange={formik.handleChange}
                        value={formik.values.name}
                        className="w-full border px-3 py-2 rounded"
                    />
                    {formik.errors.name && <p className="text-red-500 text-sm">{formik.errors.name}</p>}
                </div>
                <div>
                    <label className="block mb-1">{t('price')}</label>
                    <input
                        name="price"
                        type="number"
                        onChange={formik.handleChange}
                        value={formik.values.price}
                        className="w-full border px-3 py-2 rounded"
                    />
                    {formik.errors.price && <p className="text-red-500 text-sm">{formik.errors.price}</p>}
                </div>
                <div>
                    <label className="block mb-1">{t('duration')}</label>
                    <input
                        name="duration"
                        type="number"
                        onChange={formik.handleChange}
                        value={formik.values.duration}
                        className="w-full border px-3 py-2 rounded"
                    />
                    {formik.errors.duration && <p className="text-red-500 text-sm">{formik.errors.duration}</p>}
                </div>
                <div>
                    <label className="block mb-1">{t('description')}</label>
                    <textarea
                        name="description"
                        onChange={formik.handleChange}
                        value={formik.values.description}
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
