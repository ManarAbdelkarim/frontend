'use client'
import { useEffect, useState } from 'react'
import { useTranslations } from 'next-intl'
import axios from 'axios'
import Cookies from 'js-cookie';
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { FaRegTrashAlt, FaEdit, FaTrashRestore } from "react-icons/fa";
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../../../store';
import { fetchServices } from '../../../store/slices/servicesSlice';
import { restoreService } from '../../../api/services'



export default function ServicesPage() {
  const dispatch = useDispatch()
  const t = useTranslations('services')
  const services = useSelector((state) => state.services.services);
  const [serviceState, setServices] = useState(services)
  const [error, setError] = useState(null)
  const router = useRouter()
  const [showDeleteServiceById, setShowDeleteServiceById] = useState()
  const [role, setRole] = useState()

  const deleteService = async (id) => {
    const token = Cookies.get('token')
    await dispatch(fetchServices(token))
    setServices(
      serviceState?.map((s) =>
        s.id === id ? { ...s, isDeleted: true } : s
      )
    )
    setShowDeleteServiceById()
  }

  const restoreServiceFunc = async (id) => {
    const token = Cookies.get("token")
    await restoreService(id, token)
    setServices(
      serviceState?.map((s) =>
        s.id === id ? { ...s, isDeleted: false } : s
      )
    )
  }

  useEffect(() => {

    const token = Cookies.get('token')
    setRole(Cookies.get('role'))
    const params = new URLSearchParams({
      all: true,
    })
    console.log(services, "in affect")
    if (services?.length) {
      setServices(services)
    }
    else {
      dispatch(fetchServices(token))
        .then((res) => {
          console.log(res, "hhhhhhhhhhhhhhhhhh")
          setServices(res.payload)
        })
        .catch(() => setError('Failed to load services'))
    }

  }, [setServices])

  return (
    <div className="max-w-4xl mx-auto p-6">

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">{t('title')}</h1>
        {role === "ADMIN" && <Link
          href="/services/add-service"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + {t('addService')}
        </Link>}
      </div>


      {error && <p className="text-red-500">{error}</p>}

      <table className="w-full border text-sm text-center">
        <thead className="bg-gray-100 text-gray-700 font-semibold">
          <tr>
            <th className="p-2 border">{t('name')}</th>
            <th className="p-2 border">{t('price')}</th>
            <th className="p-2 border">{t('duration')}</th>
            {role === "ADMIN" && <th className="p-2 border">{t('actions')}</th>}
          </tr>
        </thead>
        <tbody>
          {serviceState?.map((srv) => (
            <tr key={srv.id} className="hover:bg-gray-50">

              <td className="border p-2">{srv.name}</td>
              <td className="border p-2">{srv.price}</td>
              <td className="border p-2">{srv.duration} min</td>
              {role === "ADMIN" && <td className="border p-2">

                {srv.isDeleted ? <button
                  onClick={() => restoreServiceFunc(srv.id)}
                  className="text-green-600 hover:underline"
                >
                  <FaTrashRestore title={t('restore')} />
                </button> :
                  <>
                    <button
                      onClick={() => setShowDeleteServiceById(srv.id)}
                      className="text-red-600 hover:underline"
                    >
                      <FaRegTrashAlt />
                    </button>
                    <button className='mx-2'>
                      <Link
                        href={`/services/edit/${srv.id}`}
                        className="text-blue-600 hover:underline"
                      >
                        <FaEdit />
                      </Link>
                    </button>
                  </>}
              </td>}
            </tr>
          ))}
        </tbody>
      </table>


      {showDeleteServiceById && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center">
          <div className="bg-white rounded-lg p-6 max-w-sm w-full text-center shadow-xl">
            <h2 className="text-lg font-semibold mb-4">{t("deleteServiceConfirm")}</h2>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => deleteService(showDeleteServiceById)}
                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
              >
                {t("delete")}
              </button>
              <button
                onClick={() => setShowDeleteServiceById()}
                className="bg-gray-200 px-4 py-2 rounded hover:bg-gray-300"
              >
                {t("cancel")}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}
