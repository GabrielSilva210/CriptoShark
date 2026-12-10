import { useState } from 'react'
import { login, register, getCurrentUser } from '../services/auth'
import { SharkFinIcon } from '../components/icons'

/* ---------- Ícones ---------- */
const iconProps = {
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

const UserIcon = () => (
  <svg {...iconProps}><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" /></svg>
)
const MailIcon = () => (
  <svg {...iconProps}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
)
const LockIcon = () => (
  <svg {...iconProps}><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
)
const EyeIcon = () => (
  <svg {...iconProps}><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg>
)
const EyeOffIcon = () => (
  <svg {...iconProps}><path d="M3 3l18 18" /><path d="M10.6 6.1A9.8 9.8 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.2M6.6 6.7A17 17 0 0 0 2 12s3.6 7 10 7a9.6 9.6 0 0 0 4-.9" /><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" /></svg>
)
const CheckIcon = () => (
  <svg {...iconProps} width={14} height={14} strokeWidth={2.4}><path d="m5 12 5 5 9-10" /></svg>
)
const ShieldIcon = () => (
  <svg {...iconProps}><path d="M12 3 4 6v6c0 4.5 3.2 8 8 9 4.8-1 8-4.5 8-9V6l-8-3Z" /><path d="m9 12 2 2 4-4" /></svg>
)
const PulseIcon = () => (
  <svg {...iconProps}><path d="M3 12h4l3-8 4 16 3-8h4" /></svg>
)
const ScaleIcon = () => (
  <svg {...iconProps}><path d="M12 4v16M6 20h12" /><path d="M5 8h14" /><path d="m5 8-3 7a3.5 3.5 0 0 0 6 0L5 8ZM19 8l-3 7a3.5 3.5 0 0 0 6 0l-3-7Z" /></svg>
)

/* ---------- Campo com ícone ---------- */
function Field({ icon, trailing, ...inputProps }) {
  return (
    <label className="group relative block">
      <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 transition-colors group-focus-within:text-blue-400">
        {icon}
      </span>
      <input
        {...inputProps}
        className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-3.5 pl-12 pr-12 text-[15px] text-white placeholder-slate-500 outline-none transition-all focus:border-blue-400/70 focus:bg-white/[0.07] focus:shadow-[0_0_0_4px_rgba(59,130,246,0.14)]"
      />
      {trailing && (
        <span className="absolute right-3 top-1/2 -translate-y-1/2">{trailing}</span>
      )}
    </label>
  )
}

/* ---------- Painel decorativo (lado esquerdo) ---------- */
const features = [
  { icon: <PulseIcon />, title: 'Mercado em tempo real', text: 'Preços, variações e volume das principais moedas.' },
  { icon: <ScaleIcon />, title: 'Compare criptomoedas', text: 'Gráficos e indicadores lado a lado, num só lugar.' },
  { icon: <ShieldIcon />, title: 'Acesso seguro', text: 'Senha criptografada e sessão protegida.' },
]


/* ---------- Mar animado com barbatana ---------- */
// onda senoidal periódica (período 400) cobrindo 1600 de largura,
// assim a camada pode deslizar 50% e emendar sem corte
function wave(y, a) {
  let d = `M0 ${y} Q100 ${y - a} 200 ${y}`
  for (let x = 400; x <= 1600; x += 200) d += ` T${x} ${y}`
  return d
}

const SEA_H = 240
const LAYERS = [
  { y: 90, a: 16, speed: 'sea-slow', fill: 'rgba(59,130,246,0.05)', stroke: 0.3 },
  { y: 130, a: 18, speed: 'sea-mid', fill: 'url(#sea-mid)', stroke: 0.9, glow: true },
  { y: 180, a: 14, speed: 'sea-fast', fill: 'url(#sea-front)', stroke: 0.45 },
]

function WaveLayer({ y, a, speed, fill, stroke, glow }) {
  const top = wave(y, a)
  return (
    <svg
      className={`sea-layer ${speed}`}
      viewBox={`0 0 1600 ${SEA_H}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d={`${top} V${SEA_H} H0 Z`} fill={fill} />
      <path
        d={top}
        fill="none"
        stroke="#60a5fa"
        strokeOpacity={stroke}
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
        filter={glow ? 'url(#sea-glow)' : undefined}
      />
    </svg>
  )
}

function Sea() {
  const [back, mid, front] = LAYERS
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0" style={{ height: SEA_H }} aria-hidden="true">
      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient id="sea-mid" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#0b1a33" />
            <stop offset="1" stopColor="#060b15" />
          </linearGradient>
          <linearGradient id="sea-front" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#081226" />
            <stop offset="1" stopColor="#060b15" />
          </linearGradient>
          <filter id="sea-glow" x="-10%" y="-50%" width="120%" height="200%">
            <feGaussianBlur stdDeviation="3" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      <WaveLayer {...back} />

      {/* barbatana: nada da esquerda para a direita, balançando; a base fica escondida pela onda da frente */}
      <div className="sea-fin-track" style={{ bottom: SEA_H - mid.y - 12 }}>
        <div className="sea-fin-bob">
          <svg width="84" height="92" viewBox="-2 -2 66 74" overflow="visible">
            <path
              d="M0 70 C14 60 21 38 18 0 C34 22 50 46 62 70 Z"
              fill="#0b1830"
              stroke="#60a5fa"
              strokeWidth="2"
              strokeLinejoin="round"
              filter="url(#sea-glow)"
            />
          </svg>
        </div>
      </div>

      <WaveLayer {...mid} />
      <WaveLayer {...front} />
    </div>
  )
}

function BrandPanel() {
  return (
    <div className="relative hidden flex-1 flex-col justify-between overflow-hidden p-12 lg:flex xl:p-16">
      {/* grade sutil */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse at 30% 40%, #000 20%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 30% 40%, #000 20%, transparent 75%)',
        }}
      />

      <Sea />

      {/* logo */}
      <div className="relative flex items-center gap-3">
        <SharkFinIcon className="h-9 w-9 text-blue-500" />
        <span className="text-2xl font-bold tracking-tight text-white">
          Cripto<span className="text-blue-400">Shark</span>
        </span>
      </div>

      {/* headline + features */}
      <div className="relative max-w-xl">
        <h2 className="auth-rise text-5xl font-extrabold leading-[1.08] tracking-tight text-white xl:text-6xl">
          O mercado cripto,
          <br />
          <span className="bg-gradient-to-r from-blue-300 via-blue-400 to-sky-300 bg-clip-text text-transparent">
            com clareza.
          </span>
        </h2>
        <p className="auth-rise mt-5 max-w-md text-lg text-slate-400" style={{ animationDelay: '0.1s' }}>
          Acompanhe, compare e entenda as principais criptomoedas em um painel feito para você.
        </p>

        <ul className="mt-10 space-y-5">
          {features.map((f, i) => (
            <li
              key={f.title}
              className="auth-rise flex items-start gap-4"
              style={{ animationDelay: `${0.2 + i * 0.1}s` }}
            >
              <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-400/10 text-blue-400">
                {f.icon}
              </span>
              <div>
                <p className="font-semibold text-white">{f.title}</p>
                <p className="text-sm text-slate-400">{f.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <p className="relative text-xs text-slate-600">© 2026 CriptoShark</p>
    </div>
  )
}

/* ---------- Tela ---------- */
export default function Login({ onLogin }) {
  const [mode, setMode] = useState('login') // 'login' | 'register'
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const isRegister = mode === 'register'
  const passwordOk = password.length >= 8

  function switchMode() {
    setMode(isRegister ? 'login' : 'register')
    setError('')
    setSuccess('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setSuccess('')

    if (isRegister && !passwordOk) {
      setError('A senha deve ter pelo menos 8 caracteres.')
      return
    }

    setLoading(true)

    try {
      if (isRegister) {
        await register({ name, email, password })
        setMode('login')
        setPassword('')
        setSuccess('Conta criada! Faça login para continuar.')
      } else {
        await login({ email, password })

        // Confirma que o cookie de sessão foi criado e já traz o nome do usuário
        const user = await getCurrentUser()
        if (!user) {
          throw new Error('Login feito, mas a sessão não foi criada. Verifique CORS/cookies.')
        }

        onLogin(user)
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative flex min-h-screen overflow-hidden bg-[#060b15]">
      {/* brilhos de fundo */}
      <div className="auth-orb pointer-events-none absolute -left-40 -top-40 h-[560px] w-[560px] rounded-full bg-blue-600/20 blur-[130px]" />
      <div className="auth-orb-slow pointer-events-none absolute -bottom-52 right-[-120px] h-[520px] w-[520px] rounded-full bg-sky-500/10 blur-[130px]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(15,28,46,0.9),transparent_60%)]" />

      <BrandPanel />

      {/* painel do formulário */}
      <div className="relative flex w-full items-center justify-center px-5 py-10 lg:w-[540px] lg:flex-shrink-0 lg:border-l lg:border-white/5 lg:bg-[#080e1a]/60 lg:backdrop-blur-xl">
        <div className="auth-rise w-full max-w-[420px]">
          {/* logo no mobile */}
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <SharkFinIcon className="h-8 w-8 text-blue-500" />
            <span className="text-xl font-bold text-white">
              Cripto<span className="text-blue-400">Shark</span>
            </span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-white">
            {isRegister ? 'Crie sua conta' : 'Bem-vindo de volta'}
          </h1>
          <p className="mt-2 text-slate-400">
            {isRegister
              ? 'Leva menos de um minuto para começar.'
              : 'Entre para acessar o seu dashboard.'}
          </p>

          <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
            {isRegister && (
              <Field
                icon={<UserIcon />}
                type="text"
                placeholder="Seu nome"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                autoComplete="name"
              />
            )}

            <Field
              icon={<MailIcon />}
              type="email"
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />

            <Field
              icon={<LockIcon />}
              type={showPassword ? 'text' : 'password'}
              placeholder="Senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete={isRegister ? 'new-password' : 'current-password'}
              trailing={
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                  className="cursor-pointer rounded-lg p-1.5 text-slate-500 transition-colors hover:text-white"
                >
                  {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              }
            />

            {isRegister && (
              <p
                className={`flex items-center gap-2 text-sm transition-colors ${
                  passwordOk ? 'text-emerald-400' : 'text-slate-500'
                }`}
              >
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                    passwordOk ? 'border-emerald-400 bg-emerald-400/15' : 'border-slate-600'
                  }`}
                >
                  {passwordOk && <CheckIcon />}
                </span>
                Mínimo de 8 caracteres
              </p>
            )}

            {error && (
              <div role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                {error}
              </div>
            )}
            {success && (
              <div className="rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-300">
                {success}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="relative mt-2 cursor-pointer overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-4 py-3.5 text-[15px] font-semibold text-white shadow-[0_8px_30px_-8px_rgba(59,130,246,0.7)] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_36px_-8px_rgba(59,130,246,0.9)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Aguarde...
                </span>
              ) : isRegister ? (
                'Criar conta'
              ) : (
                'Entrar'
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-slate-400">
            {isRegister ? 'Já tem uma conta?' : 'Ainda não tem conta?'}{' '}
            <button
              type="button"
              onClick={switchMode}
              className="cursor-pointer font-semibold text-blue-400 transition-colors hover:text-blue-300"
            >
              {isRegister ? 'Entrar' : 'Cadastre-se'}
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}
