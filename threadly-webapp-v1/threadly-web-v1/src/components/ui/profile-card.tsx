"use client"

import Image from "next/image"
import { X } from "lucide-react"

import { cn } from "@/lib/utils"

export interface ProfileCardProps {
  avatarUrl: string
  avatarAlt?: string
  userName: string
  subtitle: string
  followLabel?: string
  onClose?: () => void
  onFollow?: () => void
  className?: string
}

export function ProfileCard({
  avatarUrl,
  avatarAlt = "",
  userName,
  subtitle,
  followLabel = "Follow",
  onClose,
  onFollow,
  className,
}: ProfileCardProps) {
  return (
    <article
      className={cn(
        "relative flex min-h-[402px] w-[312px] flex-col items-center rounded-[30px] px-6 pb-6 pt-7 shadow-sm",
        className,
      )}
    >
      <button
        type="button"
        aria-label="Close profile card"
        onClick={onClose}
        className="absolute right-5 top-5 flex size-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <X aria-hidden="true" className="size-7" strokeWidth={1.8} />
      </button>

      <div className="relative mt-1 size-40 overflow-hidden rounded-full bg-foreground">
        <Image
          src={avatarUrl}
          alt={avatarAlt}
          fill
          sizes="160px"
          className="object-cover"
        />
      </div>

      <h2 className="mt-5 max-w-full truncate text-center text-[28px] font-semibold leading-9">
        {userName}
      </h2>
      <p className="max-w-full truncate text-center text-[28px] leading-9 text-muted-foreground">
        {subtitle}
      </p>

      <button
        type="button"
        onClick={onFollow}
        className="mt-auto h-[72px] w-full rounded-[22px] bg-foreground px-6 text-[28px] font-semibold leading-9 text-background transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        {followLabel}
      </button>
    </article>
  )
}
