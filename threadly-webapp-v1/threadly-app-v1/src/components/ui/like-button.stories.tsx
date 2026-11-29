import { LikeButton } from "@/components/ui/like-button"
import type { Meta, StoryObj } from "@storybook/react-native"
import { useState } from "react"

function InteractiveLikeButton({ initialLiked, size }: { initialLiked: boolean; size: number }) {
  const [liked, setLiked] = useState(initialLiked)

  return <LikeButton liked={liked} size={size} onPress={() => setLiked((current) => !current)} />
}

function LikeButtonStory({ initialLiked, size }: { initialLiked: boolean; size: number }) {
  return (
    <InteractiveLikeButton key={String(initialLiked)} initialLiked={initialLiked} size={size} />
  )
}

const meta = {
  title: "UI/LikeButton",
  component: LikeButtonStory,
  args: { initialLiked: false, size: 48 },
} satisfies Meta<typeof LikeButtonStory>

export default meta

type Story = StoryObj<typeof meta>

export const Unliked: Story = {}

export const Liked: Story = {
  args: { initialLiked: true },
}
