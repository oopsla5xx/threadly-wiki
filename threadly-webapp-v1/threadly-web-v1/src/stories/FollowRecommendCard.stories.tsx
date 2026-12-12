import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { fn } from "storybook/test"

import { FollowRecommendCard } from "@/components/ui/follow-recommend-card"

const meta = {
  title: "UI/FollowRecommendCard",
  component: FollowRecommendCard,
  parameters: { layout: "padded" },
  args: {
    avatarUrl: "https://i.pravatar.cc/120?img=47",
    userName: "Victoria",
    role: "UX Researcher",
    bio: [
      "🔍 Share various product UX research",
      "📒 UX research-related book publishing",
      "📍 full member of the UX research society",
    ],
    followerAvatarUrls: [
      "https://i.pravatar.cc/48?img=5",
      "https://i.pravatar.cc/48?img=9",
      "https://i.pravatar.cc/48?img=15",
    ],
    followersLabel: "1,234 Followers",
    actionLabel: "Follow",
    onAction: fn(),
  },
  tags: ["autodocs"],
} satisfies Meta<typeof FollowRecommendCard>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithoutFollowers: Story = {
  args: { followerAvatarUrls: [], followersLabel: "No followers yet" },
}
