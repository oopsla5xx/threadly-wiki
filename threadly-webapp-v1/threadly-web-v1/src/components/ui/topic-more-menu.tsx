"use client"

import { Menu } from "@base-ui/react/menu"
import { CirclePlus, Ellipsis, Flag, SquarePlus } from "lucide-react"

import { cn } from "@/lib/utils"

export interface TopicMoreMenuProps {
  onAddAsColumn?: () => void
  onCreateFeed?: () => void
  onReport?: () => void
  triggerLabel?: string
  addAsColumnLabel?: string
  createFeedLabel?: string
  reportLabel?: string
  className?: string
}

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"

export function TopicMoreMenu({
  onAddAsColumn,
  onCreateFeed,
  onReport,
  triggerLabel = "Thêm tùy chọn",
  addAsColumnLabel = "Thêm dưới dạng cột",
  createFeedLabel = "Tạo bảng feed mới",
  reportLabel = "Báo cáo chủ đề",
  className,
}: TopicMoreMenuProps) {
  return (
    <Menu.Root>
      <Menu.Trigger
        aria-label={triggerLabel}
        className={cn(
          "flex size-10 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted data-[popup-open]:bg-muted",
          focusRing,
          className,
        )}
      >
        <Ellipsis aria-hidden="true" className="size-7" strokeWidth={2} />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner side="bottom" align="end" sideOffset={10}>
          <Menu.Popup className="w-[min(480px,calc(100vw-2rem))] overflow-hidden rounded-[2rem] bg-popover text-popover-foreground shadow-xl outline-none ring-1 ring-border transition-opacity duration-150 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 motion-reduce:transition-none">
            <Menu.Item
              onClick={onAddAsColumn}
              className={cn(
                "flex min-h-[112px] cursor-default select-none items-center justify-between gap-6 border-b border-border px-10 text-[25px] font-semibold leading-tight outline-none data-[highlighted]:bg-muted",
                focusRing,
              )}
            >
              <span>{addAsColumnLabel}</span>
              <SquarePlus aria-hidden="true" className="size-9 shrink-0" strokeWidth={1.8} />
            </Menu.Item>
            <Menu.Item
              onClick={onCreateFeed}
              className={cn(
                "flex min-h-[112px] cursor-default select-none items-center justify-between gap-6 border-b border-border px-10 text-[25px] font-semibold leading-tight outline-none data-[highlighted]:bg-muted",
                focusRing,
              )}
            >
              <span>{createFeedLabel}</span>
              <CirclePlus aria-hidden="true" className="size-9 shrink-0" strokeWidth={1.8} />
            </Menu.Item>
            <Menu.Item
              onClick={onReport}
              className={cn(
                "flex min-h-[112px] cursor-default select-none items-center justify-between gap-6 px-10 text-[25px] font-semibold leading-tight text-destructive outline-none data-[highlighted]:bg-destructive/10",
                focusRing,
              )}
            >
              <span>{reportLabel}</span>
              <Flag aria-hidden="true" className="size-9 shrink-0" strokeWidth={1.8} />
            </Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}
