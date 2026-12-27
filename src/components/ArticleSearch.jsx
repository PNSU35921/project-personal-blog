import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search } from 'lucide-react'
import axios from 'axios'
import { Input } from '@/components/ui/input'

export default function ArticleSearch() {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const keyword = query.trim()

  return (
    <div
      role="search"
      className="relative w-full lg:w-110 lg:max-w-[45%]"
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
      onKeyDown={event => {
        if (event.key === 'Escape') {
          event.preventDefault()
          event.currentTarget.querySelector('input').focus()
          setOpen(false)
        }
      }}
    >
      <Input
        type="search"
        aria-label="Search articles"
        placeholder="Search"
        autoComplete="off"
        value={query}
        onFocus={() => setOpen(true)}
        onClick={() => setOpen(true)}
        onChange={event => {
          setQuery(event.target.value)
          setOpen(true)
        }}
        className="h-12 rounded-xl border-[#dad6d1] bg-white pr-12 text-base"
      />
      <Search size={22} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
      {open && keyword && <Results key={keyword} keyword={keyword} />}
    </div>
  )
}

function Results({ keyword }) {
  const [posts, setPosts] = useState([])
  const [message, setMessage] = useState('Searching...')

  useEffect(() => {
    const controller = new AbortController()
    const timer = setTimeout(async () => {
      try {
        const { data } = await axios.get('https://blog-post-project-api.vercel.app/posts', {
          params: { keyword, page: 1, limit: 6 },
          signal: controller.signal,
          timeout: 15000,
        })
        if (!Array.isArray(data.posts)) throw new Error('Invalid search response')
        setPosts(data.posts)
        setMessage(data.posts.length ? '' : 'No articles found.')
      } catch {
        if (!controller.signal.aborted) setMessage('Search unavailable. Please try again.')
      }
    }, 300)

    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [keyword])

  return (
    <div className="absolute inset-x-0 top-full z-30 mt-2 max-h-[55vh] overflow-y-auto rounded-xl bg-white p-1 shadow-lg">
      <p role="status" className="px-4 py-3 empty:hidden">{message}</p>
      <ul aria-label="Search results">
        {posts.map(post => (
          <li key={post.id}>
            <Link
              to={`/post/${post.id}`}
              className="block rounded-xl px-4 py-3 text-base leading-snug hover:bg-[#efeeeb] hover:text-[#75716b] focus-visible:bg-[#efeeeb]"
            >
              {post.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
