import axios from 'axios'
import { useEffect, useState } from 'react'
import { Loader2, Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

import BlogCard from './BlogCard'


const categories = ['Highlight', 'Cat', 'Inspiration', 'General']

export default function ArticleSection() {
  const [category, setCategory] = useState('Highlight')

  return (
    <section className="mx-auto w-full max-w-[1440px] px-6 py-10 lg:px-12 xl:px-[120px]">
      <h2 className="mb-6 text-2xl font-semibold text-[#26231e]">
        Latest articles
      </h2>

      <div className="flex flex-col gap-4 rounded-2xl bg-[#efeeeb] p-4 lg:flex-row lg:items-center lg:justify-between">

        {/* Desktop Category */}
        <div className="hidden items-center gap-2 lg:flex">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              className={`rounded-lg px-5 py-3 font-medium transition-colors ${
                category === item
                  ? 'bg-[#dad6d1] text-[#26231e]'
                  : 'text-[#75716b] hover:bg-[#f9f8f6]'
              }`}
              disabled={category === item}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full lg:w-[320px]">
          <Input
            type="search"
            placeholder="Search"
            aria-label="Search articles"
            className="h-12 rounded-lg border-[#dad6d1] bg-white pr-12 text-base"
          />

          <Search
            size={20}
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#75716b]"
          />
        </div>

        {/* Mobile Category */}
        <div className="flex flex-col gap-2 lg:hidden">
          <label
            htmlFor="article-category"
            className="text-sm font-medium text-[#75716b]"
          >
            Category
          </label>

          <Select
            value={category}
            onValueChange={(value) => setCategory(value)}
          >
            <SelectTrigger
              id="article-category"
              className="h-12 w-full rounded-lg border-[#dad6d1] bg-white text-base"
            >
              <SelectValue placeholder="Select category" />
            </SelectTrigger>

            <SelectContent>
              {categories.map((item) => (
                <SelectItem key={item} value={item}>
                  {item}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <ArticleList key={category} category={category} />
    </section>
  )
}

const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

// Changing the category key resets the list and page together.
function ArticleList({ category }) {
  const [posts, setPosts] = useState([])
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(false)
  const [retry, setRetry] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchPosts() {
      setIsLoading(true)
      setError(false)
      try {
        const { data } = await axios.get('https://blog-post-project-api.vercel.app/posts', {
          params: {
            page,
            limit: 6,
            category: category === 'Highlight' ? undefined : category,
          },
          signal: controller.signal,
          timeout: 15000,
        })

        if (controller.signal.aborted) return
        if (!Array.isArray(data.posts)) throw new Error('Invalid posts response')

        setPosts(previous => page === 1 ? data.posts : [...previous, ...data.posts])
        setHasMore(data.currentPage < data.totalPages)
      } catch {
        if (!controller.signal.aborted) setError(true)
      } finally {
        if (!controller.signal.aborted) setIsLoading(false)
      }
    }

    fetchPosts()
    return () => controller.abort()
  }, [category, page, retry])

  return (
    <div className="mt-12">
      <div className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2">
        {posts.map(post => (
          <BlogCard
            key={post.id}
            id={post.id}
            image={post.image}
            category={post.category}
            title={post.title}
            description={post.description}
            author={post.author}
            date={dateFormat.format(new Date(post.date))}
          />
        ))}
      </div>

      <div className="mt-8 text-center" aria-live="polite">
        {isLoading ? (
          <p className="flex items-center justify-center gap-2">
            <Loader2 aria-hidden="true" size={20} className="animate-spin" />
            Loading...
          </p>
        ) : error ? (
          <div>
            <p>Could not load articles.</p>
            <button type="button" className="mt-2 underline" onClick={() => setRetry(n => n + 1)}>
              Try again
            </button>
          </div>
        ) : hasMore && posts.length > 0 ? (
          <button
            type="button"
            className="cursor-pointer font-medium underline hover:text-muted-foreground"
            onClick={() => setPage(previous => previous + 1)}
          >
            View More
          </button>
        ) : !hasMore && posts.length === 0 && (
          <p>No articles found.</p>
        )}
      </div>
    </div>
  )
}
