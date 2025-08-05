import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { getLang } from '../../libs/locale'
import './globals.css'
import LayoutWrapper from './components/LayoutWrapper'

export const metadata = {
  title: 'BeautyBook',
  description: 'Appointment System'
}

type Props = {
  children: React.ReactNode
}

export default async function RootLayout({ children }: Props) {
  const messages = await getMessages()
  const locale = getLang()
  const dir = locale === 'ar' ? 'rtl' : 'ltr'

  return (
    <html lang={locale} dir={dir}>
      <body
        dir={dir}
        className="font-sans min-h-screen bg-[url('/images/background.png')] bg-cover bg-center bg-no-repeat"
      >
        <NextIntlClientProvider locale={locale} messages={messages}>
          <LayoutWrapper dir={dir}>
            {children}
          </LayoutWrapper>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
