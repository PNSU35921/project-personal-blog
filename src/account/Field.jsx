export default function Field({ name, label, error, type = 'text', ...props }) {
  const Component = type === 'textarea' ? 'textarea' : 'input'
  return (
    <label className="block text-sm font-medium">
      {label}
      <Component
        className="entry"
        name={name}
        type={Component === 'input' ? type : undefined}
        aria-invalid={!!error}
        {...props}
      />
      {error && (
        <span role="alert" className="mt-1 block text-red-700">
          {error}
        </span>
      )}
    </label>
  )
}
