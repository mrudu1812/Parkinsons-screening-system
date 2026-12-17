import { useState } from "react";
import { ArrowLeft, Brain, Eye, EyeOff, MailCheck, AlertCircle, CheckCircle2, Stethoscope } from "lucide-react";
import "./LoginPage.css";

const initialForms = {
  login: { email: "", password: "", remember: true },
  register: { name: "", email: "", password: "", confirm: "", consent: false },
  forgot: { email: "" },
  reset: { password: "", confirm: "" },
};

export default function LoginPage() {
  const [view, setView] = useState("login");
  const [forms, setForms] = useState(initialForms);
  const [visible, setVisible] = useState({});
  const [feedback, setFeedback] = useState(null);

  const update = (form, field, value) => setForms(old => ({ ...old, [form]: { ...old[form], [field]: value } }));
  const switchView = next => { setView(next); setFeedback(null); };
  const toggleVisibility = id => setVisible(old => ({ ...old, [id]: !old[id] }));
  const showError = message => setFeedback({ type: "error", message });
  const showSuccess = message => setFeedback({ type: "success", message });
  const validEmail = email => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleLogin = e => {
    e.preventDefault();
    const { email, password } = forms.login;
    if (!validEmail(email.trim())) return showError("Please enter a valid email address.");
    if (!password) return showError("Please enter your password to sign in.");
    showSuccess("Form validated. Backend authentication will be connected next.");
  };
  const handleRegister = e => {
    e.preventDefault();
    const { name, email, password, confirm, consent } = forms.register;
    if (!name.trim()) return showError("Please enter your full name.");
    if (!validEmail(email.trim())) return showError("Please enter a valid email address.");
    if (password.length < 8) return showError("Password must be at least 8 characters long.");
    if (password !== confirm) return showError("Passwords do not match. Please re-enter.");
    if (!consent) return showError("Please consent to the Privacy Policy before creating an account.");
    switchView("verify");
  };
  const handleForgot = e => {
    e.preventDefault();
    const email = forms.forgot.email.trim();
    if (!validEmail(email)) return showError("Please enter a valid email address.");
    showSuccess(`Password reset flow is ready for ${email}. Connect the backend to send the email.`);
  };
  const handleReset = e => {
    e.preventDefault();
    const { password, confirm } = forms.reset;
    if (password.length < 8) return showError("New password must be at least 8 characters.");
    if (password !== confirm) return showError("Passwords do not match.");
    showSuccess("Password fields validated. Connect the backend to update the password.");
  };

  const PasswordField = ({ form, field, label, placeholder, id, autoComplete }) => (
    <div className="cpd-field">
      <label htmlFor={id}>{label}</label>
      <div className="cpd-password-wrap">
        <input id={id} type={visible[id] ? "text" : "password"} value={forms[form][field]}
          onChange={e => update(form, field, e.target.value)} placeholder={placeholder}
          autoComplete={autoComplete} required />
        <button type="button" className="cpd-eye" aria-label={visible[id] ? "Hide password" : "Show password"}
          onClick={() => toggleVisibility(id)}>{visible[id] ? <EyeOff size={18} /> : <Eye size={18} />}</button>
      </div>
    </div>
  );

  return (
    <div className="cpd-auth-page">
      <header className="cpd-auth-header">
        <a className="cpd-brand" href="/" aria-label="ClarityPD home"><span className="cpd-brand-mark"><Brain size={22} /></span><span>ClarityPD</span></a>
        <a className="cpd-back-home" href="/"><ArrowLeft size={17} /> Back to Home</a>
      </header>
      <main className="cpd-auth-main">
        <div className="cpd-auth-container">
          <div className="cpd-auth-intro">
            <h1>Your ClarityPD account</h1>
            <p>Save screening progress, review cited explanations, and manage your privacy preferences.</p>
          </div>
          <section className="cpd-auth-card">
            {(view === "login" || view === "register") && <div className="cpd-auth-tabs" role="tablist" aria-label="Account access">
              <button type="button" role="tab" aria-selected={view === "login"} className={view === "login" ? "active" : ""} onClick={() => switchView("login")}>Sign In</button>
              <button type="button" role="tab" aria-selected={view === "register"} className={view === "register" ? "active" : ""} onClick={() => switchView("register")}>Create Account</button>
            </div>}
            {feedback && <div className={`cpd-feedback ${feedback.type}`} role="alert">
              {feedback.type === "success" ? <CheckCircle2 size={19} /> : <AlertCircle size={19} />}<span>{feedback.message}</span>
            </div>}

            {view === "login" && <form className="cpd-form" onSubmit={handleLogin}>
              <div className="cpd-field"><label htmlFor="login-email">Email address</label>
                <input id="login-email" type="email" required placeholder="name@example.org" autoComplete="email"
                  value={forms.login.email} onChange={e => update("login", "email", e.target.value)} /></div>
              <PasswordField form="login" field="password" id="login-password" label="Password" placeholder="Enter your password" autoComplete="current-password" />
              <div className="cpd-form-row">
                <label className="cpd-checkbox"><input type="checkbox" checked={forms.login.remember} onChange={e => update("login", "remember", e.target.checked)} /><span>Keep session active on this device</span></label>
                <button type="button" className="cpd-text-button" onClick={() => switchView("forgot")}>Forgot password?</button>
              </div>
              <button className="cpd-primary-button" type="submit">Sign In to ClarityPD</button>
              <div className="cpd-form-footer"><span>Active session timeout: 30 min</span><button type="button" className="cpd-text-button" onClick={() => switchView("verify")}>Verify email</button></div>
            </form>}

            {view === "register" && <form className="cpd-form cpd-register-form" onSubmit={handleRegister}>
              <div className="cpd-field"><label htmlFor="reg-name">Full name</label><input id="reg-name" type="text" required placeholder="e.g., Elena Alvarez" autoComplete="name" value={forms.register.name} onChange={e => update("register", "name", e.target.value)} /></div>
              <div className="cpd-field"><label htmlFor="reg-email">Email address</label><input id="reg-email" type="email" required placeholder="name@example.org" autoComplete="email" value={forms.register.email} onChange={e => update("register", "email", e.target.value)} /></div>
              <PasswordField form="register" field="password" id="reg-password" label="Password" placeholder="Minimum 8 characters" autoComplete="new-password" />
              <PasswordField form="register" field="confirm" id="reg-confirm" label="Confirm password" placeholder="Re-enter your password" autoComplete="new-password" />
              <label className="cpd-checkbox cpd-consent"><input type="checkbox" checked={forms.register.consent} onChange={e => update("register", "consent", e.target.checked)} /><span>I consent to the Privacy Policy and understand that screening data is encrypted and used solely for screening support.</span></label>
              <button className="cpd-primary-button" type="submit">Create Account</button>
            </form>}

            {view === "forgot" && <form className="cpd-form" onSubmit={handleForgot}>
              <div className="cpd-panel-heading"><h2>Reset your password</h2><p>Enter your registered email address and we will send a secure password reset link.</p></div>
              <div className="cpd-field"><label htmlFor="forgot-email">Email address</label><input id="forgot-email" type="email" required placeholder="name@example.org" autoComplete="email" value={forms.forgot.email} onChange={e => update("forgot", "email", e.target.value)} /></div>
              <button className="cpd-primary-button" type="submit">Send Reset Link</button>
              <div className="cpd-form-links"><button type="button" className="cpd-text-button" onClick={() => switchView("login")}>Back to Sign In</button><button type="button" className="cpd-text-button muted" onClick={() => switchView("reset")}>Have a reset code?</button></div>
            </form>}

            {view === "reset" && <form className="cpd-form" onSubmit={handleReset}>
              <div className="cpd-panel-heading"><h2>Choose a new password</h2><p>Use at least 8 characters with a mix of letters and numbers.</p></div>
              <PasswordField form="reset" field="password" id="reset-password" label="New password" placeholder="Minimum 8 characters" autoComplete="new-password" />
              <PasswordField form="reset" field="confirm" id="reset-confirm" label="Confirm new password" placeholder="Re-enter new password" autoComplete="new-password" />
              <button className="cpd-primary-button" type="submit">Update Password</button>
              <button type="button" className="cpd-text-button" onClick={() => switchView("login")}>Back to Sign In</button>
            </form>}

            {view === "verify" && <div className="cpd-verify-panel">
              <span className="cpd-verify-icon"><MailCheck size={27} /></span><h2>Verify your email address</h2>
              <p>We sent a verification link to your inbox. Confirm your address to enable saved screening progress and PDF report exports.</p>
              <div className="cpd-verify-actions"><button type="button" className="cpd-primary-button" onClick={() => switchView("login")}>Continue to Sign In</button><button type="button" className="cpd-text-button" onClick={() => switchView("login")}>Return to Sign In</button></div>
            </div>}
          </section>
          <div className="cpd-medical-note" role="note"><Stethoscope size={20} /><span>ClarityPD provides screening support and educational resources only—it is not a clinical diagnosis.</span></div>
        </div>
      </main>
    </div>
  );
}
