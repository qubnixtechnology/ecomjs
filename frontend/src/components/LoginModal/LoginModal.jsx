import { useState } from 'react'
import Button from '../Button/Button'

const emptyRegisterProfile = {
  name: '',
  email: '',
  password: '',
  phone: '',
  address: '',
}

function LoginModal({ isOpen, mode, onClose, onLogin, onRegister, onModeChange }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [profile, setProfile] = useState(emptyRegisterProfile)
  const [error, setError] = useState('')

  if (!isOpen) return null

  const isRegister = mode === 'register'

  const handleLoginSubmit = (event) => {
    event.preventDefault()
    const didLogin = onLogin(email, password)

    if (!didLogin) {
      setError('No matching profile found. Please register first or check your email and password.')
    }
  }

  const handleRegisterSubmit = (event) => {
    event.preventDefault()

    if (!profile.name.trim() || !profile.email.trim() || !profile.password) {
      setError('Name, email, and password are required.')
      return
    }

    const didRegister = onRegister(profile)

    if (!didRegister) {
      setError('A profile with this email already exists. Please login instead.')
      return
    }

    setProfile(emptyRegisterProfile)
  }

  const switchMode = (nextMode) => {
    setError('')
    onModeChange(nextMode)
  }

  return (
    <div className="modal-backdrop" role="presentation">
      <section className="login-modal" role="dialog" aria-modal="true" aria-labelledby="login-title">
        <button className="modal-close" type="button" onClick={onClose} aria-label="Close login">
          ×
        </button>
        <p className="eyebrow">{isRegister ? 'Create profile' : 'Customer login'}</p>
        <h2 id="login-title">{isRegister ? 'Register your profile' : 'Login to your profile'}</h2>
        <p className="modal-copy">
          {isRegister
            ? 'Create a customer profile and use it immediately for checkout.'
            : 'Enter the email and password for your registered profile.'}
        </p>

        <div className="auth-switch">
          <button className={!isRegister ? 'active' : ''} type="button" onClick={() => switchMode('login')}>
            Login
          </button>
          <button className={isRegister ? 'active' : ''} type="button" onClick={() => switchMode('register')}>
            Register
          </button>
        </div>

        {isRegister ? (
          <form onSubmit={handleRegisterSubmit}>
            <label>
              Name
              <input
                value={profile.name}
                onChange={(event) => setProfile({ ...profile, name: event.target.value })}
                type="text"
              />
            </label>
            <label>
              Email
              <input
                value={profile.email}
                onChange={(event) => setProfile({ ...profile, email: event.target.value })}
                type="email"
              />
            </label>
            <label>
              Password
              <input
                value={profile.password}
                onChange={(event) => setProfile({ ...profile, password: event.target.value })}
                type="password"
              />
            </label>
            <label>
              Phone
              <input
                value={profile.phone}
                onChange={(event) => setProfile({ ...profile, phone: event.target.value })}
                type="tel"
              />
            </label>
            <label>
              Address
              <input
                value={profile.address}
                onChange={(event) => setProfile({ ...profile, address: event.target.value })}
                type="text"
              />
            </label>
            {error && <p className="form-error">{error}</p>}
            <Button type="submit">Create profile</Button>
          </form>
        ) : (
          <form onSubmit={handleLoginSubmit}>
            <label>
              Email
              <input value={email} onChange={(event) => setEmail(event.target.value)} type="email" />
            </label>
            <label>
              Password
              <input value={password} onChange={(event) => setPassword(event.target.value)} type="password" />
            </label>
            {error && <p className="form-error">{error}</p>}
            <Button type="submit">Login</Button>
          </form>
        )}
      </section>
    </div>
  )
}

export default LoginModal
