'use client'

import { useTranslations } from 'next-intl'
import { useFormik } from 'formik'
import { useRouter } from 'next/navigation'
import * as Yup from 'yup'
import axios from 'axios'
import Cookies from 'js-cookie'
import { createService } from '../../../../api/services'

export default function AddService() {
    const t = useTranslations('services')
    const router = useRouter()

    const formik = useFormik({
        initialValues: {
            name: '',
            price: '',
            duration: '',
            description: ''
        },
        validationSchema: Yup.object({
            name: Yup.string().required(t('validation.name')),
            price: Yup.number().required(t('validation.price')).min(0),
            duration: Yup.number().required(t('validation.duration')).min(1),
            description: Yup.string()
        }),
        onSubmit: async (values, { setSubmitting, setErrors }) => {
            const token = Cookies.get('token')
            if (!token) return router.push('/login')

            try {
                await createService(values, token)
                router.push('/services')
            } catch (err) {
                console.error("Error creating service:", err)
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