import { useState, useEffect, lazy, Suspense } from 'react'
import { Link, useParams } from 'react-router-dom'
import axios from 'axios'
import { CircleAlert } from 'lucide-react'
import { AuthorBio } from './Layout'

const PostActions = lazy(() => import('./PostActions'))

const ReactMarkdown = lazy(() => import('react-markdown'))

export function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 py-24">
      <CircleAlert size={64} />
      <h1 className="text-2xl font-bold">Page Not Found</h1>
      <Link className="rounded-full bg-[#26231e] px-10 py-3 text-white" to="/">
        Go To Homepage
      </Link>
    </div>
  )
}

export default function ViewPost() {
  const { postId } = useParams()
  return /^[1-9]\d*$/.test(postId)
    ? <Article key={postId} id={postId} />
    : <NotFound />
}

function Article({ id }) {
  const [post, setPost] = useState(null)
  const [error, setError] = useState(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    window.scrollTo(0, 0)
    const controller = new AbortController()
    axios.get(`https://blog-post-project-api.vercel.app/posts/${id}`, {
      signal: controller.signal,
      timeout: 15000,
    }).then(({ data }) => {
      if (String(data?.id) !== id) throw new Error('Invalid article')
      setPost(data)
    }).catch(err => {
      if (!controller.signal.aborted) setError(err.response?.status || 500)
    })
    return () => controller.abort()
  }, [id, attempt])

  if (error === 404) return <NotFound />
  if (error) return (
    <div role="alert" className="m-auto py-20 text-center">
      <p>Could not load this article.</p>
      <button className="mt-4 underline" onClick={() => {
        setError(null)
        setAttempt(n => n + 1)
      }}>Try again</button>
    </div>
  )
  if (!post) return <p role="status" className="m-auto py-20">Loading...</p>

  return (
    <div className="mx-auto w-full max-w-[1296px] px-5 py-8 md:px-12 md:py-14">
      <img src={post.image} alt={post.title}
        className="h-[clamp(220px,40vw,560px)] w-full rounded-2xl object-cover" />
      <div className="mt-8 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">
        <article className="min-w-0">
          <div className="flex items-center gap-3 text-sm">
            <span className="rounded-full bg-green-200 px-3 py-1 font-semibold text-green-800">
              {post.category}
            </span>
            <time dateTime={post.date} className="text-[#75716b]">
              {new Date(post.date).toLocaleDateString('en-GB', {
                day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
              })}
            </time>
          </div>
          <h1 className="my-4 text-3xl font-bold tracking-tight md:text-4xl">{post.title}</h1>
          <p>{post.description}</p>
          <Suspense fallback={<p>Loading...</p>}>
            <div className="markdown"><ReactMarkdown>{post.content}</ReactMarkdown></div>
          </Suspense>
          <Suspense fallback={null}>
            <PostActions likes={post.likes} />
          </Suspense>
        </article>
        <aside className="rounded-2xl bg-[#efeeeb] p-6">
          <div className="flex items-center gap-3 border-b border-[#dad6d1] pb-5">
            <img className="size-14 rounded-full object-cover" alt=""
              src="https://res.cloudinary.com/dcbpjtd1r/image/upload/v1728449784/my-blog-post/xgfy0xnvyemkklcqodkg.jpg" />
            <div>
              <p className="text-sm text-[#75716b]">Author</p>
              <h2 className="text-xl font-bold">{post.author}</h2>
            </div>
          </div>
          <AuthorBio />
        </aside>
      </div>
    </div>
  )
}
