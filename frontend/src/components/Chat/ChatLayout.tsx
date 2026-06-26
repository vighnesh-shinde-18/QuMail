import { useState, useEffect } from 'react'
import ChatList from './ChatList'
import ChatWindow from './ChatWindow'
import { getSessions, createSession } from '../../api/chat'
import type { ChatSession } from '../../types/chat'
import { useToast } from '../Toast/Toast'
import './ChatLayout.css'

export default function ChatLayout() {
    const [sessions, setSessions] = useState<ChatSession[]>([])
    const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null)
    const [newPeerId, setNewPeerId] = useState('')
    const [isCreating, setIsCreating] = useState(false)
    const { addToast } = useToast()

    useEffect(() => {
        loadSessions()
        const interval = setInterval(loadSessions, 5000)
        return () => clearInterval(interval)
    }, [])

    async function loadSessions() {
        try {
            const fetched = await getSessions()
            setSessions(fetched)
        } catch (error) {
            console.error('Failed to load sessions', error)
        }
    }

    async function handleNewChat() {
        const peerId = newPeerId.trim()
        if (!peerId) return

        try {
            setIsCreating(true)
            const newSession = await createSession({
                peer_id: peerId,
                security_level: 2,
            })
            setSessions(prev => [newSession, ...prev])
            setSelectedSessionId(newSession.id)
            setNewPeerId('')
            addToast('Chat started', 'success')
        } catch (error) {
            addToast('Failed to start chat', 'error')
        } finally {
            setIsCreating(false)
        }
    }

    return (
        <div className="chat-layout">
            <div className="chat-sidebar">
                <div className="chat-sidebar-header">
                    <div>
                        <span className="chat-kicker">Secure messaging</span>
                        <h2>Conversations</h2>
                    </div>
                </div>

                <div className="chat-create-card">
                    <label className="chat-create-label" htmlFor="chat-peer-id">Start a new session</label>
                    <div className="chat-create-row">
                        <input
                            id="chat-peer-id"
                            type="email"
                            value={newPeerId}
                            onChange={(e) => setNewPeerId(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleNewChat()}
                            placeholder="recipient@example.com"
                        />
                        <button
                            onClick={handleNewChat}
                            className="new-chat-btn"
                            disabled={isCreating || !newPeerId.trim()}
                        >
                            {isCreating ? '...' : 'Start'}
                        </button>
                    </div>
                </div>

                <ChatList
                    sessions={sessions}
                    selectedId={selectedSessionId}
                    onSelect={setSelectedSessionId}
                />
            </div>
            <div className="chat-main">
                {selectedSessionId ? (
                    <ChatWindow sessionId={selectedSessionId} />
                ) : (
                    <div className="chat-placeholder">
                        <div className="chat-placeholder-card">
                            <span className="chat-kicker">Encrypted channel</span>
                            <h3>Select a conversation</h3>
                            <p>Choose an existing session or create a new secure chat to begin protected messaging.</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
