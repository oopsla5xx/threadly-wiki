"use client"

import { UserRound } from "lucide-react"
import type { ChangeEvent, InputHTMLAttributes } from "react"

import { cn } from "@/lib/utils"

export interface ReplyInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void
  className?: string
}

export function ReplyInput({
  className,
  placeholder = "Reply to this thread...",
  ...props
}: ReplyInputProps) {
  return (
    <div className={cn("w-full p-3", className)}>
      <label className="flex h-[72px] py-4 w-full items-center gap-4 rounded-full bg-muted px-5">
        <span
          aria-hidden="true"
          className="flex size-9 shrink-0 items-center justify-center rounded-full bg-background text-muted-foreground"
        >
          <UserRound className="size-6" strokeWidth={2} />
        </span>
        <input
          className="min-w-0 flex-1 bg-transparent text-[22px] leading-7 text-foreground outline-none placeholder:text-muted-foreground focus-visible:outline-none"
          placeholder={placeholder}
          {...props}
        />
      </label>
    </div>
  )
}
