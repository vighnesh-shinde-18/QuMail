import { useState, useEffect } from 'react'
import { X, Moon, Sun, Shield, User } from 'lucide-react'
import { getSettings, updateSettings } from '../../api/settings'
import { getAuthStatus } from '../../api/auth'
import { useToast } from '../Toast/Toast'
import DiagnosticsPanel from '../Security/DiagnosticsPanel'
import './SettingsModal.css'

interface SettingsModalProps {
    isOpen: boolean
    onClose: () => void
}

export default function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
    const { addToast } = useToast()
    const [theme, setTheme] = useState<'light' | 'dark'>('dark')
    const [securityLevel, setSecurityLevel] = useState<number>(2)
    const [account, setAccount] = useState<{ email: string; provider: string; connected_at: string } | null>(null)

    useEffect(() => {
        if (isOpen) {
            loadSettings()
        }
    }, [isOpen])

    async function loadSettings() {
        try {
            const [settings, authStatus] = await Promise.all([getSettings(), getAuthStatus()])
            setTheme(settings.theme === 'light' ? 'light' : 'dark')
            setSecurityLevel(settings.security_level || 2)
            setAccount(authStatus.accounts[0] || null)
        } catch (error) {
            console.error('Failed to load settings:', error)
        }
    }

    async function handleThemeChange(newTheme: 'light' | 'dark') {
        const oldTheme = theme
        setTheme(newTheme)
        updateBodyClass(newTheme)
        localStorage.setItem('qumail_theme', newTheme)

        try {
            await updateSettings({ theme: newTheme, security_level: securityLevel })
            addToast(`Switched to ${newTheme} mode`, 'success')
        } catch (error) {
            console.error('Failed to save theme:', error)
            setTheme(oldTheme)
            updateBodyClass(oldTheme)
            localStorage.setItem('qumail_theme', oldTheme)
            addToast('Failed to save theme', 'error')
        }
    }

    async function handleSecurityLevelChange(level: number) {
        setSecurityLevel(level)

        try {
            await updateSettings({ theme, security_level: level })
        } catch (error) {
            console.error('Failed to save security level:', error)
            addToast('Failed to save security level', 'error')
        }
    }

    function updateBodyClass(selectedTheme: string) {
        document.body.classList.remove('theme-light', 'theme-dark')
        document.body.classList.add(`theme-${selectedTheme}`)
    }

    if (!isOpen) return null

    return (
        <div className="settings-overlay" onClick={onClose}>
            <div className="settings-modal" onClick={e => e.stopPropagation()}>
                <div className="settings-header">
                    <h2>Settings</h2>
                    <button className="close-button" onClick={onClose}>
                        <X size={20} />
                    </button>
                </div>

                <div className="settings-content">
                    <section className="settings-section">
                        <h3><User size={18} /> Account</h3>
                        <div className="settings-item">
                            <label>Current account</label>
                            <div className="account-info">
                                <span className="email-badge">{account?.email || 'Not connected'}</span>
                                <span className="provider-badge">
                                    {account ? `${account.provider} OAuth` : 'No provider'}
                                </span>
                            </div>
                        </div>
                        {account && (
                            <div className="account-meta">
                                Connected {new Date(account.connected_at).toLocaleString()}
                            </div>
                        )}
                    </section>

                    <section className="settings-section">
                        <h3><Moon size={18} /> Appearance</h3>
                        <div className="settings-item">
                            <label>Theme</label>
                            <div className="theme-toggle">
                                <button
                                    className={`theme-btn ${theme === 'dark' ? 'active' : ''}`}
                                    onClick={() => handleThemeChange('dark')}
                                >
                                    <Moon size={16} /> Dark
                                </button>
                                <button
                                    className={`theme-btn ${theme === 'light' ? 'active' : ''}`}
                                    onClick={() => handleThemeChange('light')}
                                >
                                    <Sun size={16} /> Light
                                </button>
                            </div>
                        </div>
                    </section>

                    <section className="settings-section">
                        <h3><Shield size={18} /> Security</h3>
                        <div className="settings-item">
                            <label>Default security level</label>
                            <select
                                className="security-select"
                                value={securityLevel}
                                onChange={(e) => handleSecurityLevelChange(Number(e.target.value))}
                            >
                                <option value="1">Quantum Secure OTP (Level 1)</option>
                                <option value="2">Quantum-Aided AES (Level 2)</option>
                                <option value="3">Post-Quantum Crypto (Level 3)</option>
                                <option value="4">No Security (Level 4)</option>
                            </select>
                        </div>
                        <div className="settings-divider"></div>
                        <DiagnosticsPanel />
                    </section>
                </div>

                <div className="settings-footer">
                    <span className="version">QuMail v1.0.0</span>
                </div>
            </div>
        </div>
    )
}
