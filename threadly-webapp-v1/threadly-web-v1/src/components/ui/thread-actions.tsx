"use client"

import { Bookmark, Heart, MessageCircle, Repeat2, Send, type LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"

type Count = number | string

export interface ThreadActionsProps {
  likeCount?: Count
  commentCount?: Count
  repostCount?: Count
  shareCount?: Count
  showBookmark?: boolean
  bookmarked?: boolean
  onLike?: () => void
  onComment?: () => void
  onRepost?: () => void
  onShare?: () => void
  onBookmark?: () => void
  className?: string
}

const actionClass =
  "flex h-9 items-center gap-1.5 rounded-full text-foreground transition-opacity hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"

function Action({
  label,
  icon: Icon,
  count,
  onClick,
  filled = false,
}: {
  label: string
  icon: LucideIcon
  count?: Count
  onClick?: () => void
  filled?: boolean
}) {
  return (
    <button type="button" aria-label={label} onClick={onClick} className={actionClass}>
      <Icon
        aria-hidden="true"
        className="size-6"
        strokeWidth={1.6}
        fill={filled ? "currentColor" : "none"}
      />
      {count !== undefined && (
        <span className="text-base text-muted-foreground">{count}</span>
      )}
    </button>
  )
}

export function ThreadActions({
  likeCount,
  commentCount,
  repostCount,
  shareCount,
  showBookmark = false,
  bookmarked = false,
  onLike,
  onComment,
  onRepost,
  onShare,
  onBookmark,
  className,
}: ThreadActionsProps) {
  return (
    <div className={cn("flex items-center gap-5", className)}>
      <Action label="Like" icon={Heart} count={likeCount} onClick={onLike} />
      <Action label="Comment" icon={MessageCircle} count={commentCount} onClick={onComment} />
      <Action label="Repost" icon={Repeat2} count={repostCount} onClick={onRepost} />
      <Action label="Share" icon={Send} count={shareCount} onClick={onShare} />
      {showBookmark && (
        <Action label="Save" icon={Bookmark} onClick={onBookmark} filled={bookmarked} />
      )}
    </div>
  )
}
