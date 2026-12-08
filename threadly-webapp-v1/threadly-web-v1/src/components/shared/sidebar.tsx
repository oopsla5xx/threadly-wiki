"use client"

import {
  AtSign,
  Bookmark,
  ChartNoAxesColumn,
  Heart,
  House,
  Lock,
  Menu,
  Plus,
  Search,
  Send,
  Smile,
  User,
  type LucideIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"

export type SidebarIconName =
  | "home"
  | "search"
  | "messages"
  | "activity"
  | "profile"
  | "insights"
  | "saved"
  | "liked"
  | "archive"
  | "hidden"

const icons: Record<SidebarIconName, LucideIcon> = {
  home: House,
  search: Search,
  messages: Send,
  activity: Heart,
  profile: User,
  insights: ChartNoAxesColumn,
  saved: Bookmark,
  liked: Heart,
  archive: Lock,
  hidden: Smile,
}

export interface SidebarItem {
  id: string
  label: string
  icon?: SidebarIconName
  trailingIcon?: SidebarIconName
}

export interface SidebarProps {
  navItems: SidebarItem[]
  feedItems: SidebarItem[]
  activeId?: string
  feedsTitle?: string
  editLabel?: string
  newThreadLabel?: string
  onSelect?: (id: string) => void
  onEditFeeds?: () => void
  onNewThread?: () => void
  onMenu?: () => void
  className?: string
}

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"

function SidebarRow({
  item,
  active,
  onSelect,
}: {
  item: SidebarItem
  active: boolean
  onSelect?: (id: string) => void
}) {
  const Icon = item.icon ? icons[item.icon] : null
  const TrailingIcon = item.trailingIcon ? icons[item.trailingIcon] : null

  return (
    <li>
      <button
        type="button"
        aria-current={active ? "page" : undefined}
        onClick={() => onSelect?.(item.id)}
        className={cn(
          "flex h-12 w-full items-center gap-3 rounded-xl px-3 text-left text-base transition-colors hover:bg-muted/60",
          focusRing,
          active ? "bg-muted font-semibold" : "font-normal",
        )}
      >
        {Icon && (
          <Icon
            aria-hidden="true"
            className="size-6 shrink-0"
            strokeWidth={1.7}
            fill={active && item.icon === "home" ? "currentColor" : "none"}
          />
        )}
        <span className="min-w-0 flex-1 truncate">{item.label}</span>
        {TrailingIcon && (
          <TrailingIcon aria-hidden="true" className="size-6 shrink-0" strokeWidth={1.7} />
        )}
      </button>
    </li>
  )
}

export function Sidebar({
  navItems,
  feedItems,
  activeId,
  feedsTitle = "Bảng feed khác",
  editLabel = "Chỉnh sửa",
  newThreadLabel = "Thread mới",
  onSelect,
  onEditFeeds,
  onNewThread,
  onMenu,
  className,
}: SidebarProps) {
  return (
    <aside
      className={cn(
        "flex h-full w-[242px] flex-col bg-background px-3.5 pb-4 pt-4 text-foreground",
        className,
      )}
    >
      <div className="flex items-center justify-between px-2">
        <div className="flex items-center gap-1.5">
          <AtSign aria-hidden="true" className="size-8" strokeWidth={2.2} />
          <span className="text-3xl font-semibold italic tracking-tight">Threadly</span>
        </div>
        <button
          type="button"
          aria-label="Menu"
          onClick={onMenu}
          className={cn("flex size-9 items-center justify-center rounded-full hover:bg-muted", focusRing)}
        >
          <Menu aria-hidden="true" className="size-6" strokeWidth={1.7} />
        </button>
      </div>

      <nav aria-label="Chính" className="mt-8">
        <ul className="space-y-0">
          {navItems.map((item) => (
            <SidebarRow key={item.id} item={item} active={item.id === activeId} onSelect={onSelect} />
          ))}
        </ul>
      </nav>

      <section aria-labelledby="sidebar-feeds-title" className="mt-9">
        <div className="flex items-center justify-between px-3">
          <h2 id="sidebar-feeds-title" className="text-sm font-semibold text-muted-foreground">
            {feedsTitle}
          </h2>
          <button
            type="button"
            onClick={onEditFeeds}
            className={cn("rounded text-sm text-muted-foreground hover:text-foreground", focusRing)}
          >
            {editLabel}
          </button>
        </div>
        <ul className="mt-2">
          {feedItems.map((item) => (
            <SidebarRow key={item.id} item={item} active={item.id === activeId} onSelect={onSelect} />
          ))}
        </ul>
      </section>

      <button
        type="button"
        onClick={onNewThread}
        className={cn(
          "mt-auto flex h-10 w-full items-center justify-center gap-2 rounded-full bg-foreground text-base font-semibold text-background transition-opacity hover:opacity-85",
          focusRing,
        )}
      >
        <Plus aria-hidden="true" className="size-5" strokeWidth={2} />
        {newThreadLabel}
      </button>
    </aside>
  )
}
