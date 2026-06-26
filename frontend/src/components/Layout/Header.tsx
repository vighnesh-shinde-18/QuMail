import { useLocation } from 'react-router-dom'
import { RefreshCw, Settings, LogOut } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import { useSecurityStatus } from '../../hooks/useSecurityStatus'
import './Header.css'

interface HeaderProps {
    onSettingsClick?: () => void
    onRefresh?: () => void
}

export default function Header({ onSettingsClick, onRefresh }: HeaderProps) {
    const location = useLocation()
    const { accounts } = useAuth()
    const { status } = useSecurityStatus()

    const getPageDetails = () => {
        const path = location.pathname
        if (path.startsWith('/inbox')) {
            return {
                eyebrow: 'Mailbox',
                title: 'Inbox',
                subtitle: 'Newest protected conversations and received messages.',
            }
        }
        if (path.startsWith('/sent')) {
            return {
                eyebrow: 'Mailbox',
                title: 'Sent',
                subtitle: 'Delivery history for encrypted and routed outbound mail.',
            }
        }
        if (path.startsWith('/drafts')) {
            return {
                eyebrow: 'Mailbox',
                title: 'Drafts',
                subtitle: 'Unfinished protected messages waiting for review.',
            }
        }
        if (path.startsWith('/compose')) {
            return {
                eyebrow: 'Workspace',
                title: 'Compose',
                subtitle: 'Prepare a secure message with the right protection level.',
            }
        }
        if (path.startsWith('/email')) {
            return {
                eyebrow: 'Message',
                title: 'Email Viewer',
                subtitle: 'Inspect metadata, trust level, and protected content.',
            }
        }
        if (path.startsWith('/chat')) {
            return {
                eyebrow: 'Workspace',
                title: 'Secure Chat',
                subtitle: 'Low-latency encrypted conversations with selectable security tiers.',
            }
        }
        return {
            eyebrow: 'Workspace',
            title: 'QuMail',
            subtitle: 'Quantum-secure communication control surface.',
        }
    }

    const handleRefresh = () => {
        if (onRefresh) {
            onRefresh()
        } else {
            window.location.reload()
        }
    }

    const handleLogout = () => {
        localStorage.removeItem('qumail_token')
        localStorage.setItem('qumail_logged_out', 'true')
        window.location.reload()
    }

    const page = getPageDetails()
    const account = accounts[0]

    return (
        <header className="header">
            <div className="header-copy">
                <span className="header-eyebrow">{page.eyebrow}</span>
                <div className="header-title-row">
                    <h1 className="header-title">{page.title}</h1>
                    <span className={`header-status-pill ${status?.km_connected ? 'online' : 'offline'}`}>
                        {status?.km_connected ? 'Key fabric online' : 'Key fabric offline'}
                    </span>
                </div>
                <p className="header-subtitle">{page.subtitle}</p>
            </div>

            <div className="header-actions">
                <button className="header-button" title="Refresh" onClick={handleRefresh}>
                    <RefreshCw size={18} />
                </button>
                <button className="header-button" title="Settings" onClick={onSettingsClick}>
                    <Settings size={18} />
                </button>

                <div className="header-user">
                    <span className="user-label">Connected account</span>
                    <span className="user-email">{account?.email || 'Not connected'}</span>
                    <button className="header-button" onClick={handleLogout} title="Logout">
                        <LogOut size={18} />
                    </button>
                </div>
            </div>
        </header>
    )
}
