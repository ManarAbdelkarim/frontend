'use client'

import { usePathname } from 'next/navigation'
import Sidebar from './Sidebar'
import { ReactNode } from 'react'
import Footer from './Footer'
import { Provider } from 'react-redux'
import { store } from '../../../store'

export default function LayoutWrapper({
    dir,
    children,
}: {
    dir: 'rtl' | 'ltr'
    children: ReactNode
}) {
    const pathname = usePathname()

    const excludedRoutes = ['/login']
    const showSidebar = !excludedRoutes.includes(pathname)

    return (
        <Provider store={store}>
            <div className="flex flex-col min-h-screen">
                <div className="flex flex-1">
                    {showSidebar && <Sidebar dir={dir} />}
                    <main className={`${showSidebar ? 'lg:ml-64' : ''} flex-1 p-4`}>
                        {children}
                    </main>
                </div>

                {showSidebar && (
                    <div className={`${showSidebar ? 'lg:ml-64' : ''}`}>
                        <Footer />
                    </div>
                )}
            </div>
        </Provider>
    )
}
