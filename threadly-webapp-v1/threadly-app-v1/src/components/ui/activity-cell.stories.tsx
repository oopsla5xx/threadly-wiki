import { ActivityCell } from "@/components/ui/activity-cell"
import type { Meta, StoryObj } from "@storybook/react-native"

const meta = {
  title: "UI/ActivityCell",
  component: ActivityCell,
  args: {
    type: "follow",
    avatar: { uri: "https://i.pravatar.cc/100?img=32" },
    username: "iamnalimov",
    timeAgo: "12m",
    message: "Followed you",
  },
} satisfies Meta<typeof ActivityCell>

export default meta

type Story = StoryObj<typeof meta>

export const Follow: Story = {}

export const FollowRequest: Story = {
  args: { type: "request" },
}
