import { Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

import BlogCard from './BlogCard'
import { blogPosts } from '../data/blogPosts'

export default function ArticleSection() {
  return (
    <section className="mx-auto w-full max-w-[1440px] px-6 py-10 lg:px-12 xl:px-[120px]">
      <h2 className="mb-6 text-2xl font-semibold text-[#26231e]">
        Latest articles
      </h2>

      <div className="flex flex-col gap-4 rounded-2xl bg-[#efeeeb] p-4 lg:flex-row lg:items-center lg:justify-between">

        {/* Desktop Category */}
        <div className="hidden items-center gap-2 lg:flex">
          <button
            type="button"
            className="rounded-lg bg-[#dad6d1] px-5 py-3 font-medium text-[#26231e]"
          >
            Highlight
          </button>

          <button
            type="button"
            className="rounded-lg px-5 py-3 text-[#75716b] hover:bg-[#dad6d1]"
          >
            Cat
          </button>

          <button
            type="button"
            className="rounded-lg px-5 py-3 text-[#75716b] hover:bg-[#dad6d1]"
          >
            Inspiration
          </button>

          <button
            type="button"
            className="rounded-lg px-5 py-3 text-[#75716b] hover:bg-[#dad6d1]"
          >
            General
          </button>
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

          <Select defaultValue="highlight">
            <SelectTrigger
              id="article-category"
              className="h-12 w-full rounded-lg border-[#dad6d1] bg-white text-base"
            >
              <SelectValue placeholder="Select category" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="highlight">Highlight</SelectItem>
              <SelectItem value="cat">Cat</SelectItem>
              <SelectItem value="inspiration">Inspiration</SelectItem>
              <SelectItem value="general">General</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Blog Cards */}
      <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2">
        <BlogCard
          image={blogPosts[0].image}
          category={blogPosts[0].category}
          title={blogPosts[0].title}
          description={blogPosts[0].description}
          author={blogPosts[0].author}
          date={blogPosts[0].date}
        />

        <BlogCard
          image={blogPosts[1].image}
          category={blogPosts[1].category}
          title={blogPosts[1].title}
          description={blogPosts[1].description}
          author={blogPosts[1].author}
          date={blogPosts[1].date}
        />

        <BlogCard
          image={blogPosts[2].image}
          category={blogPosts[2].category}
          title={blogPosts[2].title}
          description={blogPosts[2].description}
          author={blogPosts[2].author}
          date={blogPosts[2].date}
        />

        <BlogCard
          image={blogPosts[3].image}
          category={blogPosts[3].category}
          title={blogPosts[3].title}
          description={blogPosts[3].description}
          author={blogPosts[3].author}
          date={blogPosts[3].date}
        />

        <BlogCard
          image={blogPosts[4].image}
          category={blogPosts[4].category}
          title={blogPosts[4].title}
          description={blogPosts[4].description}
          author={blogPosts[4].author}
          date={blogPosts[4].date}
        />

        <BlogCard
          image={blogPosts[5].image}
          category={blogPosts[5].category}
          title={blogPosts[5].title}
          description={blogPosts[5].description}
          author={blogPosts[5].author}
          date={blogPosts[5].date}
        />
      </div>
    </section>
  )
}