"use client"

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"

import { cn } from "@/lib/utils"

export interface TabItem {
  value: string
  label: string
  disabled?: boolean
}

export interface TabsProps {
  items: TabItem[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  "aria-label"?: string
  className?: string
}

export function Tabs({
  items,
  value,
  defaultValue = items[0]?.value,
  onValueChange,
  "aria-label": ariaLabel,
  className,
}: TabsProps) {
  return (
    <TabsPrimitive.Root
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next) => onValueChange?.(String(next))}
      className={className}
    >
      <TabsPrimitive.List
        aria-label={ariaLabel}
        className="grid auto-cols-fr grid-flow-col border-b border-border"
      >
        {items.map((item) => (
          <TabsPrimitive.Tab
            key={item.value}
            value={item.value}
            disabled={item.disabled}
            className={cn(
              "relative h-14 truncate px-3 text-base font-semibold text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none",
              "after:absolute after:inset-x-3 after:-bottom-px after:h-0.5 after:bg-foreground after:opacity-0 after:transition-opacity data-[active]:text-foreground data-[active]:after:opacity-100 motion-reduce:after:transition-none",
            )}
          >
            {item.label}
          </TabsPrimitive.Tab>
        ))}
      </TabsPrimitive.List>
    </TabsPrimitive.Root>
  )
}
