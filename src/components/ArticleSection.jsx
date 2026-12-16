import { useState } from 'react'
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

      {/* Blog Cards */}
      <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2">
        {blogPosts.map((post) => (
          <BlogCard
            key={post.id}
            image={post.image}
            category={post.category}
            title={post.title}
            description={post.description}
            author={post.author}
            date={post.date}
          />
        ))}
      </div>
    </section>
  )
}