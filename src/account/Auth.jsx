import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CircleCheck } from 'lucide-react'
import Field from './Field'
import { accounts, validate } from './mock'

export default function Auth({ signup = false, onLogin }) {
  const navigate = useNavigate()
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)
  const title = signup ? 'Sign up' : 'Log in'
  function submit(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    data.email = data.email.trim().toLowerCase()
    if (signup) {
      data.name = data.name.trim()
      data.username = data.username.trim()
      const issues = validate(data)
      if (data.password.length < 8 || !data.password.trim())
        issues.password = 'Use at least 8 characters.'
      if (Object.keys(issues).length) return setErrors(issues)
      accounts.push(data)
      setDone(true)
    } else {
      const account = accounts.find((a) => a.email === data.email)
      if (!account || account.password !== data.password)
        return setErrors({ password: 'Incorrect email or password.' })
      onLogin(account)
      navigate('/')
    }
  }
  return (
    <div className="mx-auto my-12 w-full max-w-xl rounded-3xl bg-[#efeeeb] px-6 py-12 text-center sm:px-16">
      {done ? (
        <>
          <CircleCheck className="mx-auto mb-5 text-emerald-600" size={60} />
          <h1 className="heading">Sign up success</h1>
          <Link className="solid mt-8" to="/login">
            Continue
          </Link>
        </>
      ) : (
        <>
          <h1 className="heading">{title}</h1>
          <p className="mt-3 text-sm text-stone-600">
            Demo only · Use a test password. Reloading resets changes.
          </p>
          <form
            noValidate
            onSubmit={submit}
            className="my-8 grid gap-5 text-left"
          >
            {signup && (
              <>
                <Field name="name" label="Name" error={errors.name} />
                <Field
                  name="username"
                  label="Username"
                  error={errors.username}
                />
              </>
            )}
            <Field
              name="email"
              type="email"
              label="Email"
              error={errors.email}
            />
            <Field
              name="password"
              type="password"
              label="Password"
              autoComplete={signup ? 'new-password' : 'current-password'}
              error={errors.password}
            />
            <button className="solid mx-auto mt-3">{title}</button>
          </form>
          {signup ? 'Already have an account?' : 'Don’t have an account yet?'}{' '}
          <Link
            className="font-semibold underline"
            to={signup ? '/login' : '/signup'}
          >
            {signup ? 'Log in' : 'Sign up'}
          </Link>
        </>
      )}
    </div>
  )
}
