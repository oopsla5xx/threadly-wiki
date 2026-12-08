"use client"

import Image from "next/image"
import {
  BadgeCheck,
  ChevronRight,
  Ellipsis,
} from "lucide-react"

import { Profile } from "@/components/ui/profile"
import { ThreadActions } from "@/components/ui/thread-actions"
import { cn } from "@/lib/utils"

export interface ThreadPostImage {
  src: string
  alt: string
}

export interface ThreadPostProps {
  avatarUrl: string
  userName: string
  time: string
  content: string
  images?: ThreadPostImage[]
  verified?: boolean
  commentCount?: number
  repliesLabel?: string
  viewActivityLabel?: string
  onMore?: () => void
  onLike?: () => void
  onComment?: () => void
  onRepost?: () => void
  onShare?: () => void
  onViewActivity?: () => void
  className?: string
}

export function ThreadPost({
  avatarUrl,
  userName,
  time,
  content,
  images = [],
  verified = false,
  commentCount,
  repliesLabel = "replies",
  viewActivityLabel = "View activity",
  onMore,
  onLike,
  onComment,
  onRepost,
  onShare,
  onViewActivity,
  className,
}: ThreadPostProps) {
  return (
    <article className={cn("w-full max-w-[481px] text-foreground", className)}>
      <div className="px-3.5 pt-4">
        <header className="flex items-center gap-3">
          <Profile avatarUrl={avatarUrl} avatarAlt="" status="add" size="sm" />
          <div className="flex min-w-0 flex-1 items-center gap-1.5">
            <span className="truncate text-base font-semibold">{userName}</span>
            {verified && (
              <BadgeCheck
                aria-label="Verified"
                className="size-4 shrink-0 fill-blue-500 text-background"
              />
            )}
            <span className="text-base text-muted-foreground">{time}</span>
          </div>
          <button
            type="button"
            aria-label="More options"
            onClick={onMore}
            className="flex size-9 items-center justify-center rounded-full text-muted-foreground hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Ellipsis aria-hidden="true" className="size-5" />
          </button>
        </header>
        <p className="mt-2 text-base leading-6">{content}</p>
      </div>

      {images.length > 0 && (
        <ul className="mt-2 flex snap-x scroll-px-3.5 gap-5 overflow-x-auto px-3.5 pb-1">
          {images.map((image, index) => (
            <li
              key={`${image.src}-${index}`}
              className="relative aspect-[425/360] w-[88%] shrink-0 snap-start overflow-hidden rounded-xl"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="424px"
                className="object-cover"
              />
            </li>
          ))}
        </ul>
      )}

      <ThreadActions
        commentCount={commentCount}
        onLike={onLike}
        onComment={onComment}
        onRepost={onRepost}
        onShare={onShare}
        className="px-3.5 pb-4 pt-3"
      />

      <div className="flex items-center justify-between border-y border-border px-3.5 py-4">
        <span className="text-base font-semibold">{repliesLabel}</span>
        <button
          type="button"
          onClick={onViewActivity}
          className="flex items-center gap-0.5 text-base text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {viewActivityLabel}
          <ChevronRight aria-hidden="true" className="size-4" />
        </button>
      </div>
    </article>
  )
}
