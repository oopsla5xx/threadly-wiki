import { FollowingButton } from "@/components/ui/following-button"
import type { Meta, StoryObj } from "@storybook/react-native"
import { useState } from "react"
import { View } from "react-native"

function InteractiveFollowingButton({ initialFollowing }: { initialFollowing: boolean }) {
  const [following, setFollowing] = useState(initialFollowing)

  return (
    <View className="w-80 max-w-full">
      <FollowingButton following={following} onPress={() => setFollowing((current) => !current)} />
    </View>
  )
}

function FollowingButtonStory({ initialFollowing }: { initialFollowing: boolean }) {
  return (
    <InteractiveFollowingButton
      key={String(initialFollowing)}
      initialFollowing={initialFollowing}
    />
  )
}

const meta = {
  title: "UI/FollowingButton",
  component: FollowingButtonStory,
  args: { initialFollowing: false },
} satisfies Meta<typeof FollowingButtonStory>

export default meta

type Story = StoryObj<typeof meta>

export const Follow: Story = {}

export const Following: Story = {
  args: { initialFollowing: true },
}
