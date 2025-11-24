import { Inter } from 'next/font/google'
import './globals.css'
import Cursor from './components/Cursor'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
    title: 'Black Friday ENSPD - Événements Spéciaux',
    description: 'Découvrez tous les événements du Black Friday ENSPD',
}

export default function RootLayout({ children }) {
    return (
        <html lang="fr">
            <body className={inter.className}>
                <Cursor />
                {children}
            </body>
        </html>
    )
}