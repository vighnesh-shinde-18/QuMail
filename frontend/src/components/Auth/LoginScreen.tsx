import { ArrowRight, Cpu, KeyRound, Mail, Shield } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import './LoginScreen.css'

export default function LoginScreen() {
    const { login } = useAuth()

    return (
        <div className="login-screen">
            <div className="login-grid">
                <section className="login-hero">
                    <div className="login-hero-copy">
                        <span className="login-kicker">Quantum-secure workspace</span>
                        <h1>Private mail, visible safeguards, and a calmer control surface.</h1>
                        <p className="login-tagline">
                            QuMail turns encryption status, key health, and protected delivery into one
                            focused workspace for secure communication teams.
                        </p>
                    </div>

                    <div className="login-stat-grid">
                        <div className="login-stat-card">
                            <span className="login-stat-label">Transport</span>
                            <strong>TLS + OAuth</strong>
                            <p>Account access is routed through Gmail with a protected session handoff.</p>
                        </div>
                        <div className="login-stat-card">
                            <span className="login-stat-label">Encryption</span>
                            <strong>4 security tiers</strong>
                            <p>Move between standard delivery, OTP, QKD-assisted AES, and PQC workflows.</p>
                        </div>
                    </div>

                    <div className="login-feature-grid">
                        <article className="login-feature-card">
                            <div className="login-feature-icon">
                                <Shield size={18} />
                            </div>
                            <div>
                                <strong>Visible trust state</strong>
                                <p>Track inbox protection, connected key material, and diagnostics at a glance.</p>
                            </div>
                        </article>
                        <article className="login-feature-card">
                            <div className="login-feature-icon">
                                <KeyRound size={18} />
                            </div>
                            <div>
                                <strong>Quantum-ready keying</strong>
                                <p>See OTP inventory, AES readiness, and post-quantum defaults in one view.</p>
                            </div>
                        </article>
                        <article className="login-feature-card">
                            <div className="login-feature-icon">
                                <Cpu size={18} />
                            </div>
                            <div>
                                <strong>Operational diagnostics</strong>
                                <p>Verify encryption flows before protected messages leave the workspace.</p>
                            </div>
                        </article>
                    </div>
                </section>

                <section className="login-panel">
                    <div className="login-panel-header">
                        <div className="login-logo">
                            <Shield size={40} />
                        </div>
                        <div>
                            <p className="login-panel-label">Secure mail cockpit</p>
                            <h2>Enter QuMail</h2>
                        </div>
                    </div>

                    <div className="login-panel-body">
                        <p>
                            Sign in with your Gmail account to open the redesigned workspace and begin
                            sending encrypted email.
                        </p>

                        <button className="login-button gmail" onClick={login}>
                            <Mail size={18} />
                            <span>Continue with Gmail</span>
                            <ArrowRight size={18} />
                        </button>

                        <div className="login-trust-strip">
                            <span>Gmail OAuth only</span>
                            <span>End-to-end encryption aware</span>
                            <span>Quantum-safe options available</span>
                        </div>
                    </div>

                    <p className="login-note">
                        Message content stays protected in transit. Providers do not receive QuMail's
                        encrypted plaintext workflow.
                    </p>
                </section>
            </div>

            <div className="login-bg-orb login-bg-orb-left"></div>
            <div className="login-bg-orb login-bg-orb-right"></div>
        </div>
    )
}
