import { useRef } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { UserRound } from 'lucide-react'
import { toast } from 'sonner'
export function Avatar({ src }) {
  return src ? (
    <img
      alt="Profile"
      className="size-10 rounded-full object-cover"
      src={src}
    />
  ) : (
    <UserRound className="size-10 rounded-full bg-stone-200 p-2" />
  )
}
export function Upload({ value, onChange, avatar = false }) {
  function pick(e) {
    const file = e.target.files[0]
    if (!file) return
    e.target.value = ''
    if (
      !['image/png', 'image/jpeg', 'image/webp'].includes(file.type) ||
      file.size > 5000000
    )
      return toast.error('Choose a JPG, PNG or WebP up to 5 MB.')
    onChange(URL.createObjectURL(file))
  }
  return (
    <div className="flex flex-wrap items-center gap-4">
      {avatar ? (
        <Avatar src={value} />
      ) : (
        value && (
          <img
            className="h-32 w-56 rounded-lg object-cover"
            src={value}
            alt="Thumbnail"
          />
        )
      )}
      <label className="line-btn focus-within:ring-2">
        {avatar ? 'Upload picture' : 'Upload thumbnail'}
        <input
          className="sr-only"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={pick}
        />
      </label>
    </div>
  )
}
export function Confirm({ action, subject, onConfirm, children }) {
  const ref = useRef(null)
  return (
    <>
      <button
        type="button"
        className={
          action === 'Delete' ? 'cursor-pointer p-2 text-red-700' : 'solid'
        }
        aria-label={action === 'Delete' ? 'Delete ' + subject : undefined}
        onClick={() => ref.current.showModal()}
      >
        {children || action}
      </button>
      <dialog
        ref={ref}
        aria-label={action}
        className="m-auto w-96 max-w-[90vw] rounded-2xl p-7 backdrop:bg-black/50"
      >
        <h2 className="mb-3 wrap-anywhere text-xl font-semibold">
          {action} {subject}?
        </h2>
        <p>This change cannot be undone.</p>
        <div className="mt-7 flex gap-3">
          <button
            type="button"
            className="line-btn"
            onClick={() => ref.current.close()}
          >
            Cancel
          </button>
          <button
            type="button"
            className="solid"
            onClick={() => {
              ref.current.close()
              onConfirm()
            }}
          >
            {action}
          </button>
        </div>
      </dialog>
    </>
  )
}
export function Notices() {
  return (
    <div className="divide-y">
      {['Maya liked your article', 'Alex commented on your article'].map(
        (message, i) => (
          <div
            className="flex items-center justify-between gap-3 py-4 text-sm"
            key={message}
          >
            {message}
            <Link className="font-semibold underline" to={'/post/' + (i + 1)}>
              View
            </Link>
          </div>
        ),
      )}
    </div>
  )
}
export function SideLink({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        'block rounded-lg px-4 py-3 font-medium ' +
        (isActive ? 'bg-[#dad6d1]' : 'text-stone-600 hover:bg-stone-100')
      }
    >
      {children}
    </NavLink>
  )
}
