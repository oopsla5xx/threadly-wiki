import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { fn } from "storybook/test"

import { SearchFilterPopover } from "@/components/ui/search-filter-popover"

const meta = {
  title: "UI/SearchFilterPopover",
  component: SearchFilterPopover,
  parameters: { layout: "centered" },
  decorators: [
    (Story) => (
      <div className="flex min-h-[480px] min-w-[420px] items-start justify-end">
        <Story />
      </div>
    ),
  ],
  args: { onApply: fn(), onSelectField: fn() },
  tags: ["autodocs"],
} satisfies Meta<typeof SearchFilterPopover>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithActiveFilter: Story = {
  args: { value: { exactMatch: false, fromProfile: "nhukrysta_l" } },
}
