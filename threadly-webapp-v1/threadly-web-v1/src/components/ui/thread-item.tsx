"use client"

import { ChevronRight, Ellipsis } from "lucide-react"

import { Profile } from "@/components/ui/profile"
import { ThreadActions, type ThreadActionsProps } from "@/components/ui/thread-actions"
import { cn } from "@/lib/utils"

export interface ThreadItemProps extends Omit<ThreadActionsProps, "className"> {
  userName: string
  time: string
  content: string
  avatarUrl?: string
  community?: string
  showThreadLine?: boolean
  onMore?: () => void
  className?: string
}

export function ThreadItem({
  userName,
  time,
  content,
  avatarUrl,
  community,
  showThreadLine = false,
  onMore,
  className,
  ...actions
}: ThreadItemProps) {
  return (
    <article className={cn("flex gap-3 bg-background px-3.5 pt-4 text-foreground", className)}>
      <div className="flex shrink-0 flex-col items-center">
        <Profile avatarUrl={avatarUrl} status="add" size="sm" />
        {showThreadLine && (
          <span aria-hidden="true" className="mt-2 mb-1 w-0.5 flex-1 rounded-full bg-border" />
        )}
      </div>

      <div className="min-w-0 flex-1 pb-4">
        <header className="flex items-center gap-1.5">
          <span className="truncate text-base font-semibold">{userName}</span>
          {community && (
            <>
              <ChevronRight aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
              <span className="truncate text-base font-semibold">{community}</span>
            </>
          )}
          <span className="shrink-0 text-base text-muted-foreground">{time}</span>
          <button
            type="button"
            aria-label="More options"
            onClick={onMore}
            className="ml-auto flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Ellipsis aria-hidden="true" className="size-5" />
          </button>
        </header>
        <p className="mt-1 whitespace-pre-line text-base leading-6">{content}</p>
        <ThreadActions {...actions} className="mt-3" />
      </div>
    </article>
  )
}
