"use client"

import { Profile, type ProfileStatus } from "@/components/ui/profile"
import { cn } from "@/lib/utils"

export interface ActivityCellProps {
  avatarUrl: string
  userName: string
  time: string
  description: string
  status?: ProfileStatus
  actionLabel?: string
  onAction?: () => void
  className?: string
}

export function ActivityCell({
  avatarUrl,
  userName,
  time,
  description,
  status = "user",
  actionLabel = "Following",
  onAction,
  className,
}: ActivityCellProps) {
  return (
    <div className={cn("flex items-start gap-3 px-4 pt-3", className)}>
      <Profile avatarUrl={avatarUrl} avatarAlt="" status={status} size="sm" />
      <div className="min-w-0 flex-1 border-b border-border pb-3">
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-base leading-5">
              <span className="font-medium">{userName}</span>{" "}
              <span className="text-muted-foreground">{time}</span>
            </p>
            <p className="truncate text-base leading-5 text-muted-foreground">
              {description}
            </p>
          </div>
          {actionLabel && (
            <button
              type="button"
              onClick={onAction}
              className="h-9 min-w-[7.5rem] shrink-0 rounded-xl border border-border px-4 text-sm font-semibold text-muted-foreground transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {actionLabel}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
