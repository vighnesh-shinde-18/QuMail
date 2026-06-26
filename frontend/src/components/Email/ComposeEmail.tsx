import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Send, X, Paperclip } from 'lucide-react'
import { sendEmail } from '../../api/emails'
import type { SendEmailForm } from '../../api/emails'
import SecurityLevelSelector from '../Security/SecurityLevelSelector'
import { SECURITY_LEVELS, type SecurityLevel } from '../../types/email'
import { useToast } from '../Toast/Toast'
import './ComposeEmail.css'

export default function ComposeEmail() {
    const navigate = useNavigate()
    const { addToast } = useToast()
    const [attachments, setAttachments] = useState<File[]>([])
    const [to, setTo] = useState('')
    const [cc, setCc] = useState('')
    const [subject, setSubject] = useState('')
    const [body, setBody] = useState('')
    const [securityLevel, setSecurityLevel] = useState<SecurityLevel>(2)
    const [isSending, setIsSending] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const selectedSecurity = SECURITY_LEVELS[securityLevel]

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files
        if (files) {
            setAttachments(prev => [...prev, ...Array.from(files)])
        }
    }

    const removeAttachment = (index: number) => {
        setAttachments(prev => prev.filter((_, i) => i !== index))
    }

    async function handleSend() {
        if (!to.trim()) {
            setError('Please enter at least one recipient')
            return
        }
        if (!subject.trim()) {
            setError('Please enter a subject')
            return
        }
        if (!body.trim() && attachments.length === 0) {
            setError('Please enter a message or add attachments')
            return
        }

        setIsSending(true)
        setError(null)

        try {
            const toAddresses = to.split(',').map(e => e.trim()).filter(Boolean)
            const ccAddresses = cc ? cc.split(',').map(e => e.trim()).filter(Boolean) : []

            const request: SendEmailForm = {
                to: toAddresses,
                cc: ccAddresses,
                subject,
                body,
                security_level: securityLevel,
                attachments,
            }

            const result = await sendEmail(request)

            if (result.success) {
                addToast('Email sent successfully', 'success')
                navigate('/sent')
            } else {
                const errorMessage = result.error || 'Failed to send email'
                setError(errorMessage)
                addToast(errorMessage, 'error')
            }
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Failed to send email'
            setError(errorMessage)
            addToast(errorMessage, 'error')
        } finally {
            setIsSending(false)
        }
    }

    function handleDiscard() {
        if (body.trim() || subject.trim() || attachments.length > 0) {
            if (!confirm('Discard this email?')) return
        }
        navigate(-1)
    }

    return (
        <div className="compose">
            <div className="compose-header">
                <div className="compose-header-copy">
                    <span className="compose-kicker">Secure draft</span>
                    <h2>Compose a protected message</h2>
                    <p>Choose recipients, set the protection level, and send with full delivery context.</p>
                </div>
                <div className="compose-actions">
                    <label className="compose-button attach">
                        <Paperclip size={18} />
                        <span>Attach</span>
                        <input
                            type="file"
                            multiple
                            onChange={handleFileSelect}
                            style={{ display: 'none' }}
                        />
                    </label>
                    <button
                        className="compose-button discard"
                        onClick={handleDiscard}
                    >
                        <X size={18} />
                        <span>Discard</span>
                    </button>
                    <button
                        className="compose-button send"
                        onClick={handleSend}
                        disabled={isSending}
                    >
                        <Send size={18} />
                        <span>{isSending ? 'Sending...' : 'Send'}</span>
                    </button>
                </div>
            </div>

            {error && (
                <div className="compose-error">
                    {error}
                </div>
            )}

            <div className="compose-workspace">
                <div className="compose-form">
                    <div className="form-row">
                        <label>To</label>
                        <input
                            type="text"
                            value={to}
                            onChange={(e) => setTo(e.target.value)}
                            placeholder="recipient@example.com"
                        />
                    </div>

                    <div className="form-row">
                        <label>Cc</label>
                        <input
                            type="text"
                            value={cc}
                            onChange={(e) => setCc(e.target.value)}
                            placeholder="cc@example.com (optional)"
                        />
                    </div>

                    <div className="form-row">
                        <label>Subject</label>
                        <input
                            type="text"
                            value={subject}
                            onChange={(e) => setSubject(e.target.value)}
                            placeholder="Email subject"
                        />
                    </div>

                    <div className="form-row security-row">
                        <label>Security</label>
                        <SecurityLevelSelector
                            value={securityLevel}
                            onChange={setSecurityLevel}
                        />
                    </div>

                    <div className="form-row body-row">
                        <textarea
                            value={body}
                            onChange={(e) => setBody(e.target.value)}
                            placeholder="Write your message..."
                            rows={15}
                        />
                    </div>

                    {attachments.length > 0 && (
                        <div className="attachments-list">
                            {attachments.map((file, i) => (
                                <div key={i} className="attachment-chip">
                                    <span className="attachment-name">{file.name}</span>
                                    <span className="attachment-size">({(file.size / 1024).toFixed(1)} KB)</span>
                                    <button onClick={() => removeAttachment(i)} className="remove-attachment">
                                        <X size={14} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}

                    <div className="form-row attachments-row">
                        <label className="attach-button">
                            <Paperclip size={16} />
                            <span>Attach files</span>
                            <input
                                type="file"
                                multiple
                                onChange={handleFileSelect}
                                style={{ display: 'none' }}
                            />
                        </label>
                    </div>
                </div>

                <aside className="compose-sidebar">
                    <div className="compose-side-card">
                        <span className="compose-side-label">Selected protection</span>
                        <strong>{selectedSecurity.name}</strong>
                        <p>{selectedSecurity.description}</p>
                    </div>
                    <div className="compose-side-card">
                        <span className="compose-side-label">Attachments</span>
                        <strong>{attachments.length}</strong>
                        <p>{attachments.length === 1 ? 'file attached' : 'files attached'} to this draft.</p>
                    </div>
                    <div className="compose-side-card">
                        <span className="compose-side-label">Delivery note</span>
                        <strong>{selectedSecurity.quantum_safe ? 'Quantum-safe capable' : 'Standard protected delivery'}</strong>
                        <p>Review recipients carefully before sending protected content to external accounts.</p>
                    </div>
                </aside>
            </div>
        </div>
    )
}
