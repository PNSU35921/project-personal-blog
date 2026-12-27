import { useContext } from 'react'
import { Session } from '../account/mock'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { useState } from 'react'
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
} from './ui/alert-dialog'
import { Copy, Facebook, Linkedin, SmilePlus, Twitter, X } from 'lucide-react'

const pill =
  'inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full border border-[#26231e] bg-white hover:bg-stone-100'
const dark = 'cursor-pointer rounded-full bg-[#26231e] px-9 py-3 text-white'

export default function PostActions({ likes }) {
  const user = useContext(Session)
  const [liked, setLiked] = useState(false)
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const url = encodeURIComponent(window.location.href)
  const shares = [
    ['Facebook', Facebook, 'https://www.facebook.com/share.php?u='],
    [
      'LinkedIn',
      Linkedin,
      'https://www.linkedin.com/sharing/share-offsite/?url=',
    ],
    ['Twitter', Twitter, 'https://www.twitter.com/share?&url='],
  ]

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      toast.custom(
        (id) => (
          <div className="relative w-full rounded-xl bg-[#5ebf6d] p-4 pr-9 text-white">
            <strong className="text-lg">Copied!</strong>
            <p className="mt-1 text-sm">
              This article has been copied to your clipboard.
            </p>
            <button
              aria-label="Dismiss notification"
              className="absolute right-3 top-4"
              onClick={() => toast.dismiss(id)}
            >
              <X size={18} />
            </button>
          </div>
        ),
        { id: 'article-copied' },
      )
    } catch {
      toast.error(
        'Could not copy the link. Please copy it from the address bar.',
      )
    }
  }

  return (
    <>
      <div className="mt-12 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#efeeeb] p-4">
        <button
          className={pill + ' px-8'}
          aria-label={`Like article, ${likes + Number(liked)} likes`}
          onClick={() => (user ? setLiked(!liked) : setOpen(true))}
        >
          <SmilePlus size={21} /> {likes + Number(liked)}
        </button>
        <div className="flex flex-wrap gap-2">
          <button className={pill + ' px-4 md:px-16'} onClick={copyLink}>
            <Copy size={18} /> Copy
          </button>
          {shares.map(([name, Icon, base]) => (
            <a
              className={pill + ' w-12'}
              key={name}
              href={base + url}
              aria-label={`Share on ${name}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon size={20} />
            </a>
          ))}
        </div>
      </div>
      <form
        className="mt-10 flex flex-col gap-3"
        onSubmit={(event) => {
          event.preventDefault()
          if (!user) return setOpen(true)
          if (event.currentTarget.querySelector('textarea').value.trim()) {
            event.currentTarget.reset()
            toast.success('Demo comment submitted')
          }
        }}
      >
        <label htmlFor="comment" className="text-xl font-semibold">
          Comment
        </label>
        <textarea
          id="comment"
          placeholder="What are your thoughts?"
          className="min-h-28 rounded-lg border border-[#75716b] bg-white p-4"
        />
        <button className={dark + ' self-end'} type="submit">
          Send
        </button>
      </form>

      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent className="justify-items-center rounded-2xl pt-14 text-center">
          <AlertDialogCancel
            variant="ghost"
            aria-label="Close"
            className="absolute right-4 top-4 cursor-pointer p-2"
          >
            <X size={20} />
          </AlertDialogCancel>
          <AlertDialogTitle className="mx-auto max-w-xs text-3xl font-bold">
            Create an account to continue
          </AlertDialogTitle>
          <AlertDialogDescription className="sr-only">
            Log in before liking an article or sending a comment.
          </AlertDialogDescription>
          <AlertDialogAction
            onClick={() => navigate('/signup')}
            className={dark + ' h-12'}
          >
            Create account
          </AlertDialogAction>
          <p className="text-sm">
            Already have an account?{' '}
            <AlertDialogAction
              onClick={() => navigate('/login')}
              variant="link"
              className="h-auto p-0 cursor-pointer font-semibold underline"
            >
              Log in
            </AlertDialogAction>
          </p>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
