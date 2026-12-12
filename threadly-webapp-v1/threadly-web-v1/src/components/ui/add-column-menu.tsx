"use client"

import { Menu } from "@base-ui/react/menu"
import { ChevronRight, SquarePlus } from "lucide-react"

import { cn } from "@/lib/utils"

export interface AddColumnMenuItem {
  id: string
  label: string
  hasSubmenu?: boolean
  onSelect?: () => void
}

export interface AddColumnMenuProps {
  items: AddColumnMenuItem[]
  title?: string
  triggerLabel?: string
  className?: string
}

export function AddColumnMenu({
  items,
  title = "Thêm cột",
  triggerLabel = "Thêm cột",
  className,
}: AddColumnMenuProps) {
  return (
    <Menu.Root>
      <Menu.Trigger
        aria-label={triggerLabel}
        className="flex size-10 items-center justify-center rounded-xl text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[popup-open]:bg-muted"
      >
        <SquarePlus aria-hidden="true" className="size-7" strokeWidth={1.8} />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner side="bottom" align="start" sideOffset={8}>
          <Menu.Popup
            className={cn(
              "min-w-[247px] origin-top-left rounded-3xl bg-popover p-2 text-popover-foreground shadow-xl outline-none ring-1 ring-border transition-opacity duration-150 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 motion-reduce:transition-none",
              className,
            )}
          >
            <Menu.Group>
              <Menu.GroupLabel className="px-3 pb-1 pt-3 text-sm font-medium text-muted-foreground">
                {title}
              </Menu.GroupLabel>
              {items.map((item) => (
                <Menu.Item
                  key={item.id}
                  onClick={item.onSelect}
                  className="flex cursor-default select-none items-center justify-between gap-6 rounded-2xl px-3 py-3.5 text-lg outline-none data-[highlighted]:bg-muted"
                >
                  {item.label}
                  {item.hasSubmenu && (
                    <ChevronRight
                      aria-hidden="true"
                      className="size-5"
                    />
                  )}
                </Menu.Item>
              ))}
            </Menu.Group>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}
