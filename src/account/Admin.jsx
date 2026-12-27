import { useState } from 'react'
import {
  Link,
  Navigate,
  Route,
  Routes,
  useNavigate,
  useParams,
} from 'react-router-dom'
import { Pencil, Trash2, Plus } from 'lucide-react'
import { toast } from 'sonner'
import { Profile, Reset } from './Member'
import { Confirm, Upload, SideLink, Notices } from './Shared'
import Field from './Field'

const pages = {
  articles: 'Article management',
  categories: 'Category management',
  profile: 'Profile',
  notifications: 'Notifications',
  'reset-password': 'Reset password',
}
const statuses = ['Draft', 'Published']

function List({ isPost, posts, setPosts, categories, setCategories }) {
  const [query, search] = useState('')
  const [status, setStatus] = useState('')
  const [category, setCategory] = useState('')
  const kind = isPost ? 'article' : 'category'
  const path = isPost ? 'articles' : 'categories'
  const items = (isPost ? posts : categories).filter((item) => {
    const text = isPost
      ? [item.title, item.description, item.content].join(' ')
      : item.name
    return (
      text.toLowerCase().includes(query.trim().toLowerCase()) &&
      (!status || status === item.status) &&
      (!category || category === item.category)
    )
  })
  function remove(item) {
    if (isPost) setPosts(posts.filter((p) => p.id !== item.id))
    else {
      setCategories(categories.filter((c) => c.id !== item.id))
      setPosts(
        posts.map((p) =>
          p.category === item.name ? { ...p, category: '' } : p,
        ),
      )
    }
    toast.success(isPost ? 'Article deleted' : 'Category deleted')
  }
  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="heading">{pages[path]}</h1>
        <Link className="solid" to="new">
          <Plus size={17} /> Create {kind}
        </Link>
      </div>
      <div className="my-6 flex flex-wrap gap-3 [&_.entry]:mt-0">
        <input
          type="search"
          className="entry min-w-40 flex-1"
          placeholder="Search…"
          aria-label="Search"
          value={query}
          onChange={(e) => search(e.target.value)}
        />
        {isPost && (
          <>
            <select
              className="entry sm:w-40"
              aria-label="Status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="">All statuses</option>
              {statuses.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            <select
              className="entry sm:w-48"
              aria-label="Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">All categories</option>
              {categories.map((c) => (
                <option key={c.id}>{c.name}</option>
              ))}
            </select>
          </>
        )}
      </div>
      <div className="divide-y rounded-xl border bg-white">
        <div className="hidden grid-cols-[2fr_1fr_1fr_6rem] gap-3 rounded-t-xl bg-stone-100 p-4 text-sm text-stone-600 lg:grid">
          <span>{isPost ? 'Article title' : 'Category'}</span>
          {isPost && (
            <>
              <span>Category</span>
              <span>Status</span>
            </>
          )}
        </div>
        {!items.length && <p className="p-6">No results found.</p>}
        {items.map((item) => {
          const title = isPost ? item.title : item.name
          return (
            <div
              key={item.id}
              className="grid grid-cols-2 items-center gap-3 p-4 text-sm wrap-anywhere lg:grid-cols-[2fr_1fr_1fr_6rem]"
            >
              <strong className="col-span-2 lg:col-span-1">{title}</strong>
              {isPost && (
                <>
                  <span>{item.category || 'Uncategorized'}</span>
                  <span
                    className={
                      item.status === 'Published'
                        ? 'text-emerald-700'
                        : 'text-amber-700'
                    }
                  >
                    ● <span>{item.status}</span>
                  </span>
                </>
              )}
              <div className="col-span-2 flex justify-end gap-2 lg:col-span-1 lg:col-start-4">
                <Link
                  to={String(item.id)}
                  aria-label={'Edit ' + title}
                  className="p-2"
                >
                  <Pencil size={18} />
                </Link>
                <Confirm
                  action="Delete"
                  subject={title}
                  onConfirm={() => remove(item)}
                >
                  <Trash2 size={18} />
                </Confirm>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

function Editor({ isPost, user, posts, setPosts, categories, setCategories }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const item = (isPost ? posts : categories).find((x) => String(x.id) === id)
  const [image, setImage] = useState(item?.image)
  const [error, setError] = useState('')
  const path = isPost ? '/admin/articles' : '/admin/categories'
  if (id && !item) return <Navigate replace to={path} />
  function submit(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    for (const key in data) data[key] = data[key].trim()
    const key = item?.id ?? crypto.randomUUID()
    if (isPost) {
      const status = e.nativeEvent.submitter?.value || 'Draft'
      if (!data.title) return setError('Enter an article title.')
      if (status === 'Published' && (!data.content || !data.category))
        return setError(
          'Choose a category and enter content before publishing.',
        )
      const post = {
        author: user.name,
        date: new Date().toISOString(),
        ...item,
        ...data,
        id: key,
        status,
        image,
      }
      setPosts(
        item ? posts.map((p) => (p.id === key ? post : p)) : [post, ...posts],
      )
      toast.success(status === 'Draft' ? 'Draft saved' : 'Article published')
    } else {
      if (!data.name) return setError('Enter a category name.')
      if (
        categories.some(
          (c) =>
            c.id !== key && c.name.toLowerCase() === data.name.toLowerCase(),
        )
      )
        return setError('Category already exists.')
      const category = { id: key, name: data.name }
      setCategories(
        item
          ? categories.map((c) => (c.id === key ? category : c))
          : [category, ...categories],
      )
      if (item)
        setPosts(
          posts.map((p) =>
            p.category === item.name ? { ...p, category: data.name } : p,
          ),
        )
      toast.success(item ? 'Category updated' : 'Category created')
    }
    navigate(path)
  }
  return (
    <form className="grid max-w-3xl gap-6" onSubmit={submit}>
      <h1 className="heading">
        {item ? 'Edit' : 'Create'} {isPost ? 'article' : 'category'}
      </h1>
      {isPost ? (
        <>
          <Upload value={image} onChange={setImage} />
          <Field
            name="title"
            label="Article title"
            defaultValue={item?.title}
          />
          <label>
            Category
            <select
              name="category"
              className="entry"
              defaultValue={item?.category || ''}
            >
              <option value="">Select category</option>
              {categories.map((c) => (
                <option key={c.id}>{c.name}</option>
              ))}
            </select>
          </label>
          <Field
            name="description"
            type="textarea"
            label="Description"
            defaultValue={item?.description}
          />
          <Field
            name="content"
            type="textarea"
            rows={10}
            label="Content (Markdown)"
            defaultValue={item?.content}
          />
        </>
      ) : (
        <Field name="name" label="Category name" defaultValue={item?.name} />
      )}
      {error && (
        <p role="alert" className="text-red-700">
          {error}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-3">
        <Link className="mr-auto underline" to={path}>
          Cancel
        </Link>
        {isPost && (
          <button className="line-btn" value="Draft">
            Save as draft
          </button>
        )}
        <button className="solid" value="Published">
          {isPost ? 'Save and publish' : 'Save'}
        </button>
      </div>
    </form>
  )
}

export default function Admin(props) {
  return (
    <div className="mx-auto grid w-full max-w-360 flex-1 md:grid-cols-[16rem_minmax(0,1fr)]">
      <aside className="bg-[#efeeeb] p-5">
        <h2 className="mb-4 px-4 text-xl font-semibold">Admin panel</h2>
        {Object.entries(pages).map(([path, label]) => (
          <SideLink key={path} to={'/admin/' + path}>
            {label}
          </SideLink>
        ))}
        <Link to="/" className="mt-6 block px-4 underline">
          View website
        </Link>
      </aside>
      <div className="min-w-0 p-5 lg:p-10">
        <Routes>
          {['articles', 'categories'].map((path) => (
            <Route key={path} path={path}>
              <Route
                index
                element={
                  <List key={path} {...props} isPost={path === 'articles'} />
                }
              />
              <Route
                path="new"
                element={
                  <Editor
                    key={path + 'new'}
                    {...props}
                    isPost={path === 'articles'}
                  />
                }
              />
              <Route
                path=":id"
                element={
                  <Editor key={path} {...props} isPost={path === 'articles'} />
                }
              />
            </Route>
          ))}
          <Route path="profile" element={<Profile {...props} />} />
          <Route path="reset-password" element={<Reset {...props} />} />
          <Route
            path="notifications"
            element={
              <>
                <h1 className="heading">Notifications</h1>
                <Notices />
              </>
            }
          />
          <Route path="*" element={<Navigate replace to="/admin/articles" />} />
        </Routes>
      </div>
    </div>
  )
}
