import { useState } from 'react'
import { AlertDialog, AlertDialogContent, AlertDialogTitle, AlertDialogDescription, AlertDialogAction, AlertDialogCancel } from './ui/alert-dialog'
import { Copy, Facebook, Linkedin, SmilePlus, Twitter, X } from 'lucide-react'

const pill = 'inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full border border-[#26231e] bg-white hover:bg-stone-100'
const dark = 'cursor-pointer rounded-full bg-[#26231e] px-9 py-3 text-white'

export default function PostActions({ likes }) {
  const [open, setOpen] = useState(false)
  const [notice, setNotice] = useState('')
  const url = encodeURIComponent(window.location.href)
  const shares = [
    ['Facebook', Facebook, 'https://www.facebook.com/sharer/sharer.php?u='],
    ['LinkedIn', Linkedin, 'https://www.linkedin.com/sharing/share-offsite/?url='],
    ['Twitter', Twitter, 'https://twitter.com/intent/tweet?url='],
  ]

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setNotice('Link copied')
    } catch {
      setNotice('Copy this link: ' + window.location.href)
    }
  }

  return (
    <>
      <div className="mt-12 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#efeeeb] p-4">
        <button className={pill + ' px-8'} aria-label={`Like article, ${likes} likes`}
          onClick={() => setOpen(true)}>
          <SmilePlus size={21} /> {likes}
        </button>
        <div className="flex flex-wrap gap-2">
          <button className={pill + ' px-4 md:px-8'} onClick={copyLink}>
            <Copy size={18} /> Copy
          </button>
          {shares.map(([name, Icon, base]) => (
            <a className={pill + ' w-12'} key={name} href={base + url}
              aria-label={`Share on ${name}`} target="_blank" rel="noopener noreferrer">
              <Icon size={20} />
            </a>
          ))}
        </div>
      </div>
      <p role="status" className="break-all text-right text-sm">{notice}</p>
      <form className="mt-10 flex flex-col gap-3" onSubmit={event => {
        event.preventDefault()
        setOpen(true)
      }}>
        <label htmlFor="comment" className="text-xl font-semibold">Comment</label>
        <textarea id="comment" placeholder="What are your thoughts?"
          className="min-h-28 rounded-lg border border-[#75716b] bg-white p-4" />
        <button className={dark + ' self-end'} type="submit">Send</button>
      </form>

      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent className="justify-items-center rounded-2xl pt-14 text-center">
            <AlertDialogCancel variant="ghost" aria-label="Close" className="absolute right-4 top-4 cursor-pointer p-2">
              <X size={20} />
            </AlertDialogCancel>
            <AlertDialogTitle className="mx-auto max-w-xs text-3xl font-bold">
              Create an account to continue
            </AlertDialogTitle>
            <AlertDialogDescription className="sr-only">
              Log in before liking an article or sending a comment.
            </AlertDialogDescription>
            <AlertDialogAction className={dark + ' h-12'}>Create account</AlertDialogAction>
            <p className="text-sm">Already have an account?{' '}
              <AlertDialogAction variant="link" className="h-auto p-0 cursor-pointer font-semibold underline">Log in</AlertDialogAction>
            </p>
          </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
