import { Search } from 'lucide-react'
import { Input } from '@/components/ui/input'

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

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

        {/* Search Input */}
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
              <SelectItem value="highlight">
                Highlight
              </SelectItem>

              <SelectItem value="cat">
                Cat
              </SelectItem>

              <SelectItem value="inspiration">
                Inspiration
              </SelectItem>

              <SelectItem value="general">
                General
              </SelectItem>
            </SelectContent>
          </Select>

        </div>

      </div>
    </section>
  )
}