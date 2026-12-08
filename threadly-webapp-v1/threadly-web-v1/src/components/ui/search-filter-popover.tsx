"use client"

import { Popover } from "@base-ui/react/popover"
import { Switch } from "@base-ui/react/switch"
import {
  Calendar,
  ChevronRight,
  Hash,
  ImageIcon,
  ListFilter,
  MessageSquareQuote,
  User,
  X,
  type LucideIcon,
} from "lucide-react"
import { useState } from "react"

import { cn } from "@/lib/utils"

export interface SearchFilters {
  date?: string
  exactMatch: boolean
  postType?: string
  fromProfile?: string
  communityOrTag?: string
}

export type SearchFilterField = "date" | "postType" | "fromProfile" | "communityOrTag"

export const emptySearchFilters: SearchFilters = { exactMatch: false }

export interface SearchFilterPopoverProps {
  value?: SearchFilters
  title?: string
  clearLabel?: string
  applyLabel?: string
  onApply?: (filters: SearchFilters) => void
  onSelectField?: (field: SearchFilterField) => void
  className?: string
}

const rows: Array<{ field: SearchFilterField; label: string; icon: LucideIcon }> = [
  { field: "date", label: "Ngày đăng", icon: Calendar },
  { field: "postType", label: "Loại bài viết", icon: ImageIcon },
  { field: "fromProfile", label: "Từ trang cá nhân", icon: User },
  { field: "communityOrTag", label: "Cộng đồng hoặc tag", icon: Hash },
]

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"

export function countActiveFilters(filters: SearchFilters) {
  return (
    rows.filter(({ field }) => Boolean(filters[field])).length +
    (filters.exactMatch ? 1 : 0)
  )
}

function isSameFilters(a: SearchFilters, b: SearchFilters) {
  return (
    a.exactMatch === b.exactMatch &&
    rows.every(({ field }) => (a[field] ?? "") === (b[field] ?? ""))
  )
}

export function SearchFilterPopover({
  value = emptySearchFilters,
  title = "Tìm kiếm nâng cao",
  clearLabel = "Xóa tất cả",
  applyLabel = "Áp dụng",
  onApply,
  onSelectField,
  className,
}: SearchFilterPopoverProps) {
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState<SearchFilters>(value)
  const activeCount = countActiveFilters(value)
  const canApply = !isSameFilters(draft, value)

  function handleOpenChange(next: boolean) {
    if (next) setDraft(value)
    setOpen(next)
  }

  function clearField(field: SearchFilterField) {
    setDraft((current) => ({ ...current, [field]: undefined }))
  }

  function handleApply() {
    onApply?.(draft)
    setOpen(false)
  }

  return (
    <Popover.Root open={open} onOpenChange={handleOpenChange}>
      <Popover.Trigger
        aria-label={activeCount > 0 ? `Bộ lọc, ${activeCount} đang bật` : "Bộ lọc"}
        className={cn(
          "flex h-8 items-center gap-0.5 rounded-full px-1.5 text-muted-foreground transition-colors hover:text-foreground data-[popup-open]:text-foreground",
          focusRing,
          activeCount > 0 && "text-foreground",
        )}
      >
        <ListFilter aria-hidden="true" className="size-5" />
        {activeCount > 0 && <span className="text-base font-semibold">{activeCount}</span>}
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner side="bottom" align="end" sideOffset={12}>
          <Popover.Popup
            className={cn(
              "w-[320px] origin-top-right rounded-3xl bg-popover text-popover-foreground shadow-xl outline-none ring-1 ring-border transition-opacity duration-150 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 motion-reduce:transition-none",
              className,
            )}
          >
            <div className="flex items-center justify-between px-4 pb-4 pt-5">
              <Popover.Title className="text-lg font-semibold">{title}</Popover.Title>
              <button
                type="button"
                onClick={() => setDraft(emptySearchFilters)}
                className={cn("rounded text-base text-muted-foreground hover:text-foreground", focusRing)}
              >
                {clearLabel}
              </button>
            </div>

            <ul className="px-2 pb-2">
              <li className="flex min-h-14 items-center gap-3 rounded-2xl px-2">
                <MessageSquareQuote aria-hidden="true" className="size-6 shrink-0" strokeWidth={1.7} />
                <span id="exact-match-label" className="flex-1 text-lg font-semibold">
                  Khớp chính xác
                </span>
                <Switch.Root
                  aria-labelledby="exact-match-label"
                  checked={draft.exactMatch}
                  onCheckedChange={(checked) =>
                    setDraft((current) => ({ ...current, exactMatch: checked }))
                  }
                  className={cn(
                    "relative h-8 w-[52px] shrink-0 rounded-full bg-muted transition-colors data-[checked]:bg-foreground motion-reduce:transition-none",
                    focusRing,
                  )}
                >
                  <Switch.Thumb className="block size-7 translate-x-0.5 rounded-full bg-background shadow transition-transform data-[checked]:translate-x-[22px] motion-reduce:transition-none" />
                </Switch.Root>
              </li>

              {rows.map(({ field, label, icon: Icon }) => {
                const fieldValue = draft[field]
                return (
                  <li key={field} className="flex min-h-14 items-center rounded-2xl">
                    <button
                      type="button"
                      onClick={() => onSelectField?.(field)}
                      className={cn("flex flex-1 items-center gap-3 rounded-2xl px-2 py-2 text-left hover:bg-muted/60", focusRing)}
                    >
                      <Icon aria-hidden="true" className="size-6 shrink-0" strokeWidth={1.7} />
                      <span className="min-w-0 flex-1">
                        <span className="block text-lg font-semibold leading-6">{label}</span>
                        {fieldValue && (
                          <span className="block truncate text-base leading-5 text-muted-foreground">
                            {fieldValue}
                          </span>
                        )}
                      </span>
                      {!fieldValue && (
                        <ChevronRight aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />
                      )}
                    </button>
                    {fieldValue && (
                      <button
                        type="button"
                        aria-label={`Xóa ${label}`}
                        onClick={() => clearField(field)}
                        className={cn("mr-2 flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:text-foreground", focusRing)}
                      >
                        <X aria-hidden="true" className="size-5" />
                      </button>
                    )}
                  </li>
                )
              })}
            </ul>

            <div className="border-t border-border p-4">
              <button
                type="button"
                disabled={!canApply}
                onClick={handleApply}
                className={cn(
                  "h-11 w-full rounded-full bg-foreground text-lg font-semibold text-background transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-50",
                  focusRing,
                )}
              >
                {applyLabel}
              </button>
            </div>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  )
}
