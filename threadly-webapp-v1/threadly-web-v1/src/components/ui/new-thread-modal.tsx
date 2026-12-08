"use client"

import { Dialog } from "@base-ui/react/dialog"
import Image from "next/image"
import {
  AlignLeft,
  ChevronRight,
  Ellipsis,
  FileText,
  Heart,
  ImageIcon,
  MapPin,
  Music2,
  NotebookText,
  MessageSquareQuote,
  SlidersHorizontal,
  Smile,
  Sticker,
  Star,
  UserRound,
} from "lucide-react"
import { useState, type ReactElement } from "react"

import { cn } from "@/lib/utils"

export interface NewThreadModalProps {
  trigger: ReactElement<Record<string, unknown>>
  userName: string
  avatarUrl?: string
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  onSubmit?: (content: string) => void
  className?: string
}

const toolbarItems = [
  { label: "Thêm ảnh hoặc video", icon: ImageIcon },
  { label: "Thêm GIF", icon: null },
  { label: "Thêm cảm xúc", icon: Heart },
  { label: "Thêm biểu tượng cảm xúc", icon: Smile },
  { label: "Thêm sticker", icon: Sticker },
  { label: "Thêm cuộc thăm dò ý kiến", icon: AlignLeft },
  { label: "Thêm trích dẫn", icon: MessageSquareQuote },
  { label: "Thêm ghi chú", icon: NotebookText },
  { label: "Thêm vị trí", icon: MapPin },
  { label: "Thêm nhạc", icon: Music2 },
] as const

const iconButtonClass =
  "flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"

function AvatarCircle({
  avatarUrl,
  className,
  iconClassName,
}: {
  avatarUrl?: string
  className: string
  iconClassName: string
}) {
  return (
    <span
      className={cn(
        "relative flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted text-muted-foreground",
        className,
      )}
    >
      {avatarUrl ? (
        <Image src={avatarUrl} alt="" fill sizes="48px" className="object-cover" />
      ) : (
        <UserRound aria-hidden="true" className={iconClassName} fill="currentColor" />
      )}
    </span>
  )
}

export function NewThreadModal({
  trigger,
  userName,
  avatarUrl,
  open,
  defaultOpen = false,
  onOpenChange,
  onSubmit,
  className,
}: NewThreadModalProps) {
  const [content, setContent] = useState("")
  const [internalOpen, setInternalOpen] = useState(defaultOpen)
  const isOpen = open ?? internalOpen
  const canSubmit = content.trim().length > 0

  function handleOpenChange(next: boolean) {
    setInternalOpen(next)
    onOpenChange?.(next)
  }

  function handleSubmit() {
    if (!canSubmit) return
    onSubmit?.(content.trim())
    setContent("")
    handleOpenChange(false)
  }

  return (
    <Dialog.Root open={isOpen} onOpenChange={handleOpenChange}>
      <Dialog.Trigger render={trigger} />
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 bg-black/50 transition-opacity duration-200 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 motion-reduce:transition-none" />
        <Dialog.Popup
          className={cn(
            "fixed left-1/2 top-1/2 flex w-[min(620px,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-3xl border border-border bg-popover text-popover-foreground shadow-xl outline-none transition-opacity duration-200 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 motion-reduce:transition-none",
            className,
          )}
        >
          <header className="grid grid-cols-[1fr_auto_1fr] items-center border-b border-border px-6 py-4">
            <Dialog.Close className="justify-self-start rounded-md text-base transition-opacity hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              Hủy
            </Dialog.Close>
            <Dialog.Title className="text-base font-semibold">Thread mới</Dialog.Title>
            <div className="flex items-center gap-2 justify-self-end">
              <button type="button" aria-label="Bản nháp" className={iconButtonClass}>
                <FileText aria-hidden="true" className="size-6" />
              </button>
              <button type="button" aria-label="Thêm tùy chọn" className={iconButtonClass}>
                <Ellipsis aria-hidden="true" className="size-6" />
              </button>
            </div>
          </header>

          <div className="px-6 pt-5">
            <div className="flex gap-3">
              <div className="flex flex-col items-center gap-2">
                <AvatarCircle avatarUrl={avatarUrl} className="size-9" iconClassName="size-6" />
                <span aria-hidden="true" className="w-0.5 flex-1 rounded-full bg-border" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 text-base">
                  <span className="font-semibold">{userName}</span>
                  <ChevronRight aria-hidden="true" className="size-4 text-muted-foreground" />
                  <span className="truncate text-muted-foreground">Cộng đồng hoặc chủ đề</span>
                </div>
                <textarea
                  aria-label="Nội dung thread"
                  value={content}
                  onChange={(event) => setContent(event.target.value)}
                  placeholder="Có gì mới?"
                  rows={1}
                  className="field-sizing-content mt-0.5 min-h-6 max-h-60 w-full resize-none bg-transparent text-base leading-6 outline-none placeholder:text-muted-foreground"
                />
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {toolbarItems.map(({ label, icon: Icon }) => (
                    <li key={label}>
                      <button type="button" aria-label={label} className={iconButtonClass}>
                        {Icon ? (
                          <Icon aria-hidden="true" className="size-5" strokeWidth={1.6} />
                        ) : (
                          <span
                            aria-hidden="true"
                            className="rounded-[5px] border-[1.6px] border-current px-0.5 text-[9px] font-bold leading-4"
                          >
                            GIF
                          </span>
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-3 flex items-center gap-3">
              <AvatarCircle avatarUrl={avatarUrl} className="size-6" iconClassName="size-4" />
              <span className="pl-3 text-base text-muted-foreground/60">Thêm vào thread</span>
            </div>
          </div>

          <footer className="mt-8 flex items-center gap-5 px-6 pb-6">
            <button
              type="button"
              className="flex items-center gap-2 rounded-md text-base font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <SlidersHorizontal aria-hidden="true" className="size-5" />
              Lựa chọn về bài viết
            </button>
            <button
              type="button"
              className="flex items-center gap-2 rounded-md text-base font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Star aria-hidden="true" className="size-5" />
              Bạn bè trên Threads
            </button>
            <button
              type="button"
              disabled={!canSubmit}
              onClick={handleSubmit}
              className="ml-auto h-11 rounded-full bg-foreground px-6 text-base font-semibold text-background transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground disabled:opacity-100"
            >
              Đăng
            </button>
          </footer>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
