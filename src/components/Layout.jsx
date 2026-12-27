import MemberMenu from '../account/MemberMenu'
import { Link, useNavigate } from 'react-router-dom'
import { Linkedin, Github, Mail, Menu } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu'

export function NavBar({ user, logout }) {
  const navigate = useNavigate()
  return (
    <nav className="border-b border-[#dad6d1] bg-[#f9f8f6]">
      <div className="mx-auto flex h-20 max-w-360 items-center justify-between px-6 lg:px-12 xl:px-30">
        <Link to="/" className="text-3xl font-semibold text-[#26231e]">
          hh<span className="text-[#12b279]">.</span>
        </Link>

        {user ? (
          <MemberMenu user={user} logout={logout} />
        ) : (
          <>
            {/* Desktop Navigation */}
            <div className="hidden items-center gap-3 md:flex">
              <Link
                to="/login"
                type="button"
                className="rounded-full border border-[#75716b] bg-white px-10 py-3 text-sm font-medium"
              >
                Log in
              </Link>

              <Link
                to="/signup"
                type="button"
                className="rounded-full bg-[#26231e] px-10 py-3 text-sm font-medium text-white"
              >
                Sign up
              </Link>
            </div>

            {/* Mobile Navigation */}
            <div className="md:hidden">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    aria-label="Open navigation menu"
                    className="flex items-center justify-center p-2"
                  >
                    <Menu size={28} />
                  </button>
                </DropdownMenuTrigger>

                <DropdownMenuContent
                  align="end"
                  sideOffset={20}
                  className="w-[calc(100vw-32px)] rounded-none border-0 bg-white p-6 shadow-md"
                >
                  <DropdownMenuItem
                    onSelect={() => navigate('/login')}
                    className="mb-4 flex cursor-pointer justify-center rounded-full border border-[#26231e] bg-white py-4 text-base font-medium"
                  >
                    Log in
                  </DropdownMenuItem>

                  <DropdownMenuItem
                    onSelect={() => navigate('/signup')}
                    className="flex cursor-pointer justify-center rounded-full bg-[#26231e] py-4 text-base font-medium text-white focus:bg-[#403c36] focus:text-white"
                  >
                    Sign up
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </>
        )}
      </div>
    </nav>
  )
}

export function HeroSection() {
  return (
    <section className="mx-auto grid max-w-360 grid-cols-1 items-center gap-8 px-6 py-10 lg:grid-cols-[1fr_1.2fr_1fr] lg:px-12 lg:py-16 xl:px-30">
      <div className="text-center lg:text-right">
        <h1 className="text-[36px] font-semibold leading-[1.2] text-[#26231e] xl:text-[44px]">
          Stay Informed,
          <br />
          Stay Inspired
        </h1>

        <p className="mt-6 text-base leading-6 text-[#75716b]">
          Discover a World of Knowledge at Your Fingertips. Your Daily Dose of
          Inspiration and Information.
        </p>
      </div>

      <img
        src="https://res.cloudinary.com/dcbpjtd1r/image/upload/v1728449784/my-blog-post/xgfy0xnvyemkklcqodkg.jpg"
        alt="Blog author with his cat"
        className="h-100 w-full rounded-2xl object-cover lg:h-120 xl:h-130"
      />

      <div className="text-left">
        <p className="text-sm text-[#75716b]">-Author</p>

        <h2 className="mt-2 text-2xl font-semibold text-[#26231e]">
          Thompson P.
        </h2>

        <AuthorBio />
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="bg-[#efeeeb] text-[#26231e]">
      <div className="mx-auto flex max-w-360 flex-col items-center justify-between gap-6 px-6 py-10 md:flex-row lg:px-12 xl:px-30">
        <div className="flex items-center gap-5">
          <p className="font-medium">Get in touch</p>

          <div className="flex items-center gap-4">
            <button type="button" aria-label="LinkedIn">
              <Linkedin size={24} />
            </button>

            <button type="button" aria-label="GitHub">
              <Github size={24} />
            </button>

            <button type="button" aria-label="Email">
              <Mail size={24} />
            </button>
          </div>
        </div>

        <Link to="/" className="font-medium underline">
          Home page
        </Link>
      </div>
    </footer>
  )
}

export function AuthorBio() {
  return (
    <>
      <p className="mt-4 text-base leading-6 text-[#75716b]">
        I am a pet enthusiast and freelance writer who specializes in animal
        behavior and care. With a deep love for cats, I enjoy sharing insights
        on feline companionship and wellness.
      </p>

      <p className="mt-4 text-base leading-6 text-[#75716b]">
        When I’m not writing, I spend time volunteering at my local animal
        shelter, helping cats find loving homes.
      </p>
    </>
  )
}
