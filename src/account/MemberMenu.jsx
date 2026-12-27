import { Bell, ChevronDown } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../components/ui/dropdown-menu'
import { Avatar, Notices } from './Shared'
export default function MemberMenu({ user, logout }) {
  const navigate = useNavigate()
  return (
    <div className="flex items-center gap-4">
      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label="Notifications"
          className="cursor-pointer rounded-full border p-2"
        >
          <Bell size={20} />
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-72 p-4">
          <strong>Notifications</strong>
          <Notices />
        </DropdownMenuContent>
      </DropdownMenu>
      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label="Account menu"
          className="flex cursor-pointer items-center gap-2"
        >
          <Avatar src={user.image} />
          <span className="hidden max-w-48 truncate sm:block">{user.name}</span>
          <ChevronDown size={16} />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuItem asChild>
            <Link to="/member/profile">Profile</Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link to="/member/reset-password">Reset password</Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link to="/admin/articles">Admin panel</Link>
          </DropdownMenuItem>
          <DropdownMenuItem
            onSelect={() => {
              logout()
              navigate('/')
            }}
          >
            Log out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
