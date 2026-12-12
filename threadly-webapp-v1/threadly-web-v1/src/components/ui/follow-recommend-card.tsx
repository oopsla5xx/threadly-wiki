"use client"

import Image from "next/image"

import { cn } from "@/lib/utils"

export interface FollowRecommendCardProps {
  avatarUrl: string
  userName: string
  role: string
  bio?: string[]
  followerAvatarUrls?: string[]
  followersLabel: string
  actionLabel?: string
  divider?: boolean
  onAction?: () => void
  className?: string
}

export function FollowRecommendCard({
  avatarUrl,
  userName,
  role,
  bio = [],
  followerAvatarUrls = [],
  followersLabel,
  actionLabel = "Follow",
  divider = true,
  onAction,
  className,
}: FollowRecommendCardProps) {
  return (
    <article className={cn("flex items-start gap-3 px-4 pt-3", className)}>
      <Image
        src={avatarUrl}
        alt=""
        width={44}
        height={44}
        className="size-11 shrink-0 rounded-full object-cover"
      />
      <div className={cn("min-w-0 flex-1 pb-4", divider && "border-b border-border")}>
        <div className="flex items-start gap-3">
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-base font-medium leading-5">{userName}</h3>
            <p className="truncate text-base leading-5 text-muted-foreground">{role}</p>
          </div>
          <button
            type="button"
            onClick={onAction}
            className="h-9 min-w-[7.5rem] shrink-0 rounded-xl border border-border px-4 text-sm font-semibold transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {actionLabel}
          </button>
        </div>
        {bio.length > 0 && (
          <ul className="mt-2 space-y-0.5 text-base leading-6">
            {bio.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        )}
        <div className="mt-3 flex items-center gap-2">
          {followerAvatarUrls.length > 0 && (
            <div className="flex">
              {followerAvatarUrls.map((url, index) => (
                <Image
                  key={url}
                  src={url}
                  alt=""
                  width={24}
                  height={24}
                  className={cn(
                    "size-6 rounded-full border-2 border-muted object-cover",
                    index > 0 && "-ml-2",
                  )}
                />
              ))}
            </div>
          )}
          <span className="text-sm text-muted-foreground">{followersLabel}</span>
        </div>
      </div>
    </article>
  )
}
