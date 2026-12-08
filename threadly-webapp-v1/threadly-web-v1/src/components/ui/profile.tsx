"use client"

import Image from "next/image"
import { Heart, Plus, Reply, Star, UserRound } from "lucide-react"
import type { ComponentProps } from "react"

import { cn } from "@/lib/utils"

export type ProfileStatus = "add" | "user" | "reply" | "like" | "star"

export interface ProfileProps {
  avatarUrl?: string
  avatarAlt?: string
  status?: ProfileStatus
  size?: "default" | "sm"
  onStatusClick?: () => void
  className?: string
}

const statusStyles: Record<ProfileStatus, string> = {
  add: "bg-foreground text-background",
  user: "bg-violet-600 text-white",
  reply: "bg-sky-400 text-white",
  like: "bg-pink-500 text-white",
  star: "bg-blue-600 text-white",
}

const statusLabels: Record<ProfileStatus, string> = {
  add: "Add profile",
  user: "View profile",
  reply: "Reply",
  like: "Like",
  star: "Favorite",
}

function StatusIcon({
  status,
  small,
}: {
  status: ProfileStatus
  small: boolean
}) {
  const iconProps: ComponentProps<typeof Plus> = {
    "aria-hidden": true,
    className: small ? "size-3" : "size-8",
    strokeWidth: 2.5,
  }

  switch (status) {
    case "user":
      return <UserRound {...iconProps} fill="currentColor" />
    case "reply":
      return <Reply {...iconProps} strokeWidth={3} />
    case "like":
      return <Heart {...iconProps} fill="currentColor" />
    case "star":
      return <Star {...iconProps} fill="currentColor" />
    default:
      return <Plus {...iconProps} />
  }
}

export function Profile({
  avatarUrl,
  avatarAlt = "Profile avatar",
  status,
  size = "default",
  onStatusClick,
  className,
}: ProfileProps) {
  const small = size === "sm"
  const badgePosition = small
    ? "absolute -bottom-0.5 -right-1.5"
    : "absolute -bottom-1 -right-3"
  const statusBadge = status ? (
    <span
      className={cn(
        "flex items-center justify-center rounded-full border-background",
        small ? "size-6 border-2" : "size-14 border-[5px]",
        statusStyles[status],
      )}
    >
      <StatusIcon status={status} small={small} />
    </span>
  ) : null

  return (
    <div className={cn("relative", small ? "size-11" : "size-28", className)}>
      {avatarUrl ? (
        <Image
          src={avatarUrl}
          alt={avatarAlt}
          fill
          sizes={small ? "44px" : "112px"}
          className="rounded-full object-cover"
        />
      ) : (
        <span
          role="img"
          aria-label={avatarAlt}
          className="flex size-full items-center justify-center overflow-hidden rounded-full bg-muted text-muted-foreground"
        >
          <UserRound
            aria-hidden="true"
            className={small ? "size-8 translate-y-1.5" : "size-20 translate-y-4"}
            fill="currentColor"
            strokeWidth={0}
          />
        </span>
      )}
      {status &&
        (onStatusClick ? (
          <button
            type="button"
            aria-label={statusLabels[status]}
            onClick={onStatusClick}
            className={cn(badgePosition, "rounded-full transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring")}
          >
            {statusBadge}
          </button>
        ) : (
          <span
            aria-label={statusLabels[status]}
            className={cn(badgePosition, "rounded-full")}
          >
            {statusBadge}
          </span>
        ))}
    </div>
  )
}
