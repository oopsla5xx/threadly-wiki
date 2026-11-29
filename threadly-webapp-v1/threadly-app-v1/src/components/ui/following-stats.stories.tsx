import { FollowingStats, type FollowingStatsProps } from "@/components/ui/following-stats"
import type { Meta, StoryObj } from "@storybook/react-native"
import { View } from "react-native"

function FollowingStatsStory(props: FollowingStatsProps) {
  return (
    <View className="w-80 max-w-full">
      <FollowingStats {...props} />
    </View>
  )
}

const meta = {
  title: "UI/FollowingStats",
  component: FollowingStatsStory,
  args: {
    avatars: [
      { id: "1", source: { uri: "https://i.pravatar.cc/100?img=12" } },
      { id: "2", source: { uri: "https://i.pravatar.cc/100?img=11" } },
      { id: "3", source: { uri: "https://i.pravatar.cc/100?img=13" } },
    ],
    followers: "412 k followers",
  },
} satisfies Meta<typeof FollowingStatsStory>

export default meta

type Story = StoryObj<typeof meta>

export const Followers: Story = {}

export const WithWebsite: Story = {
  args: { website: "fb.com" },
}
