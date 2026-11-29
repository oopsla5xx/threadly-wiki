import { SegmentedPicker } from "@/components/ui/segmented-picker"
import type { Meta, StoryObj } from "@storybook/react-native"
import { useState } from "react"
import { View } from "react-native"

const options = [
  { label: "Threads", value: "threads" },
  { label: "Replies", value: "replies" },
]

function SegmentedPickerStory() {
  const [value, setValue] = useState("threads")

  return (
    <View className="w-80 max-w-full">
      <SegmentedPicker
        accessibilityLabel="Profile content"
        options={options}
        value={value}
        onValueChange={setValue}
      />
    </View>
  )
}

const meta = {
  title: "UI/SegmentedPicker",
  component: SegmentedPickerStory,
} satisfies Meta<typeof SegmentedPickerStory>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
