'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Cookies from 'js-cookie';

export default function HomePage() {
  const router = useRouter()
  const [token, setToken] = useState(Cookies.get('token'))

  useEffect(() => {
    if (token) {
      router.push(`/dashboard`)
    } else {
      router.push(`/login`)
    }
  }, [])

  useEffect(() => {
  }, [token])

  return null
}
