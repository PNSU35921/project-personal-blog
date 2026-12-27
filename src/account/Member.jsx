import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { toast } from 'sonner'
import Field from './Field'
import { validate } from './mock'
import { Confirm, Upload, Avatar, SideLink } from './Shared'

export function Profile({ user, save }) {
  const [image, setImage] = useState(user.image)
  const [errors, setErrors] = useState({})
  function submit(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    for (const key in data) data[key] = data[key].trim()
    data.email = data.email.toLowerCase()
    const issues = validate(data, user)
    setErrors(issues)
    if (Object.keys(issues).length) return
    save({ ...user, ...data, image })
    toast.success('Profile updated')
  }
  return (
    <form onSubmit={submit} noValidate className="grid max-w-xl gap-6">
      <h1 className="heading">Profile</h1>
      <Upload avatar value={image} onChange={setImage} />
      {['name', 'username', 'email'].map((key) => (
        <Field
          key={key}
          label={key[0].toUpperCase() + key.slice(1)}
          name={key}
          defaultValue={user[key]}
          error={errors[key]}
        />
      ))}
      <button className="solid justify-self-start">Save</button>
    </form>
  )
}
export function Reset({ user, save }) {
  const [values, setValues] = useState({})
  const [error, setError] = useState('')
  function reset() {
    if (values.current !== user.password)
      return setError('Current password is incorrect.')
    if (!values.next?.trim() || values.next.length < 8)
      return setError('Use at least 8 characters.')
    if (values.next !== values.confirm)
      return setError('Passwords do not match.')
    save({ ...user, password: values.next })
    setValues({})
    setError('')
    toast.success('Password updated')
  }
  return (
    <div className="grid max-w-xl justify-items-start gap-6 [&_label]:w-full">
      <h1 className="heading">Reset password</h1>
      {Object.entries({
        current: 'Current password',
        next: 'New password',
        confirm: 'Confirm new password',
      }).map(([key, label]) => (
        <Field
          key={key}
          name={key}
          type="password"
          label={label}
          value={values[key] || ''}
          onChange={(e) => setValues({ ...values, [key]: e.target.value })}
        />
      ))}
      {error && (
        <p role="alert" className="text-red-700">
          {error}
        </p>
      )}
      <Confirm action="Reset" subject="password" onConfirm={reset}>
        Reset password
      </Confirm>
    </div>
  )
}
export default function Member(props) {
  return (
    <div className="mx-auto grid w-full max-w-5xl gap-8 px-5 py-12 md:grid-cols-[15rem_1fr]">
      <aside>
        <div className="mb-5 flex items-center gap-3 font-semibold">
          <Avatar src={props.user.image} />
          <span className="truncate">{props.user.name}</span>
        </div>
        <SideLink to="/member/profile">Profile</SideLink>
        <SideLink to="/member/reset-password">Reset password</SideLink>
      </aside>
      <Routes>
        <Route path="profile" element={<Profile {...props} />} />
        <Route path="reset-password" element={<Reset {...props} />} />
        <Route path="*" element={<Navigate replace to="/member/profile" />} />
      </Routes>
    </div>
  )
}
