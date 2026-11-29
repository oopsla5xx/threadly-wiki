import { Text } from "@/components/ui/text"
import { cn } from "@/lib/utils"
import { Pressable, View } from "react-native"

type SegmentedPickerOption = {
  label: string
  value: string
}

type SegmentedPickerProps = {
  options: readonly SegmentedPickerOption[]
  value: string
  onValueChange: (value: string) => void
  accessibilityLabel?: string
  className?: string
}

function SegmentedPicker({
  options,
  value,
  onValueChange,
  accessibilityLabel,
  className,
}: SegmentedPickerProps) {
  return (
    <View
      accessibilityRole="tablist"
      accessibilityLabel={accessibilityLabel}
      className={cn("flex-row border-b border-neutral-300 dark:border-neutral-700", className)}
    >
      {options.map((option) => {
        const selected = option.value === value

        return (
          <Pressable
            key={option.value}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            className="relative min-h-12 flex-1 items-center justify-center"
            onPress={() => {
              if (!selected) onValueChange(option.value)
            }}
          >
            <Text
              className={cn(
                "text-sm font-semibold",
                selected ? "text-foreground" : "text-neutral-400",
              )}
            >
              {option.label}
            </Text>
            {selected ? (
              <View
                pointerEvents="none"
                className="absolute -bottom-px left-0 right-0 h-0.5 bg-foreground"
              />
            ) : null}
          </Pressable>
        )
      })}
    </View>
  )
}

export { SegmentedPicker }
export type { SegmentedPickerOption, SegmentedPickerProps }
