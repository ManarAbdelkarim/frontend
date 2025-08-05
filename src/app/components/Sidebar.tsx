'use client'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { useState, useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import Cookies from 'js-cookie';
import { Home, ClipboardList, Users, Shield, LogOut } from 'lucide-react';

export default function Sidebar({ dir }: { dir: 'rtl' | 'ltr' }) {

    type LinkType = {
        href: string
        label: string
        icon?: React.ReactNode
        roles?: string[]
    }

    const t = useTranslations('sidebar')
    const pathname = usePathname()
    const router = useRouter()
    const [isOpen, setIsOpen] = useState(false)
    const [links, setLinks] = useState<LinkType[]>([]);
    const [showLogoutConfirm, setShowLogoutConfirm] = useState(false)

    const role: string | undefined = Cookies.get('role')

    const allLinks = [
        { href: '/dashboard', label: 'لوحة التحكم', roles: ['ADMIN', 'STAFF'], icon: <Home className="w-5 h-5 mr-2" /> },
        { href: '/services', label: 'الخدمات', roles: ['ADMIN', 'STAFF'], icon: <ClipboardList className="w-5 h-5 mr-2" /> },
        { href: '/staff', label: 'الموظفون', roles: ['ADMIN'], icon: <Users className="w-5 h-5 mr-2" /> },
        { href: '/admin', label: 'الإدارة', roles: ['ADMIN'], icon: <Shield className="w-5 h-5 mr-2" /> },
    ];

    useEffect(() => {
        const filteredLinks = allLinks.filter(link => link.roles?.includes(role || ""));
        setLinks(filteredLinks);
    }, [role]);
    useEffect(() => setIsOpen(false), [pathname]);

    const handleLogout = () => {
        Cookies.remove('token')
        Cookies.remove('role')
        router.push('/login')
    }


    return (
        <>
            <button
                className={`lg:hidden p-4 focus:outline-none z-50 fixed top-4 ${dir === 'rtl' ? 'left-4' : 'right-4'} bg-gray-200 rounded`}
                onClick={() => setIsOpen(!isOpen)}
                dir='rtl'
            >
                ☰
            </button>

            <div
                className={`fixed top-0 ${dir === 'rtl' ? 'right-0' : 'left-0'} h-full w-64 bg-white shadow-lg transform transition-transform z-40
                ${isOpen ? 'translate-x-0' : dir === 'rtl' ? 'translate-x-full' : '-translate-x-full'} lg:translate-x-0`}
            >
                <nav className="flex flex-col justify-between h-full p-6 text-gray-800 font-medium">
                    <div className="flex flex-col gap-4">
                        {links.map(link => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`hover:text-blue-600 flex items-center gap-2 ${pathname === link.href ? 'text-blue-600' : ''}`}
                            >
                                {link.icon}
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    <div className="pt-6 border-t mt-6">
                        <button
                            onClick={() => setShowLogoutConfirm(true)}
                            className="text-red-600 flex items-center gap-2 hover:text-red-700"
                        >
                            <LogOut className="w-5 h-5" />
                            تسجيل الخروج
                        </button>
                    </div>
                </nav>
            </div>

            {showLogoutConfirm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center">
                    <div className="bg-white rounded-lg p-6 max-w-sm w-full text-center shadow-xl">
                        <h2 className="text-lg font-semibold mb-4">هل أنت متأكد أنك تريد تسجيل الخروج؟</h2>
                        <div className="flex justify-center gap-4">
                            <button
                                onClick={handleLogout}
                                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                            >
                                نعم، تسجيل الخروج
                            </button>
                            <button
                                onClick={() => setShowLogoutConfirm(false)}
                                className="bg-gray-200 px-4 py-2 rounded hover:bg-gray-300"
                            >
                                إلغاء
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}
