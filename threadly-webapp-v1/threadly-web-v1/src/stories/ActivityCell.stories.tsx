import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { fn } from "storybook/test"

import { ActivityCell } from "@/components/ui/activity-cell"

const meta = {
  title: "UI/ActivityCell",
  component: ActivityCell,
  parameters: { layout: "padded" },
  args: {
    avatarUrl: "https://i.pravatar.cc/120?img=47",
    userName: "Victoria",
    time: "15m",
    description: "Followed you",
    status: "user",
    actionLabel: "Following",
    onAction: fn(),
  },
  tags: ["autodocs"],
} satisfies Meta<typeof ActivityCell>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Types: Story = {
  render: (args) => (
    <div className="max-w-xl">
      <ActivityCell {...args} />
      <ActivityCell
        {...args}
        avatarUrl="https://i.pravatar.cc/120?img=12"
        userName="Alex"
        time="1h"
        description="Liked your thread"
        status="like"
        actionLabel=""
      />
      <ActivityCell
        {...args}
        avatarUrl="https://i.pravatar.cc/120?img=32"
        userName="Mina"
        time="3h"
        description="Replied to your thread"
        status="reply"
        actionLabel=""
      />
    </div>
  ),
}
