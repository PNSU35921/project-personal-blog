import { Linkedin, Github, Mail } from 'lucide-react'

export function NavBar() {
  return (
    <nav className="border-b border-[#dad6d1] bg-[#f9f8f6]">
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-6 lg:px-12 xl:px-[120px]">
        <a href="/" className="text-3xl font-semibold text-[#26231e]">
          hh<span className="text-[#12b279]">.</span>
        </a>

        <div className="flex items-center gap-2 md:gap-3">
          <button
            type="button"
            className="rounded-full border border-[#75716b] bg-white px-5 py-2.5 text-sm font-medium md:px-10 md:py-3"
          >
            Log in
          </button>

          <button
            type="button"
            className="rounded-full bg-[#26231e] px-5 py-2.5 text-sm font-medium text-white md:px-10 md:py-3"
          >
            Sign up
          </button>
        </div>
      </div>
    </nav>
  )
}

export function HeroSection() {
  return (
    <section className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-8 px-6 py-10 lg:grid-cols-[1fr_1.2fr_1fr] lg:px-12 lg:py-16 xl:px-[120px]">

      {/* Heading */}
      <div className="text-center lg:text-right">
        <h1 className="text-[36px] font-semibold leading-[1.2] text-[#26231e] xl:text-[44px]">
          Stay Informed,
          <br />
          Stay Inspired
        </h1>

        <p className="mt-6 text-base leading-6 text-[#75716b]">
          Discover a World of Knowledge at Your Fingertips.
          Your Daily Dose of Inspiration and Information.
        </p>
      </div>

      {/* Author Image */}
      <img
        src="https://res.cloudinary.com/dcbpjtd1r/image/upload/v1728449784/my-blog-post/xgfy0xnvyemkklcqodkg.jpg"
        alt="Blog author with his cat"
        className="h-[400px] w-full rounded-2xl object-cover lg:h-[480px] xl:h-[520px]"
      />

      {/* Author Information */}
      <div className="text-left">
        <p className="text-sm text-[#75716b]">
          -Author
        </p>

        <h2 className="mt-2 text-2xl font-semibold text-[#26231e]">
          Thompson P.
        </h2>

        <p className="mt-4 text-base leading-6 text-[#75716b]">
          I am a pet enthusiast and freelance writer who specializes
          in animal behavior and care. With a deep love for cats,
          I enjoy sharing insights on feline companionship and wellness.
        </p>

        <p className="mt-4 text-base leading-6 text-[#75716b]">
          When I’m not writing, I spend time volunteering at my
          local animal shelter, helping cats find loving homes.
        </p>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="bg-[#efeeeb] text-[#26231e]">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-6 px-6 py-10 md:flex-row lg:px-12 xl:px-[120px]">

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

        <a href="/" className="font-medium underline">
          Home page
        </a>
      </div>
    </footer>
  )
}