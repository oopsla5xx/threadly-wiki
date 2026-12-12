import { Thread, type ThreadProps } from "@/components/ui/thread"
import type { Meta, StoryObj } from "@storybook/react-native"
import { useState } from "react"

function ThreadStory({ liked: initialLiked = false, likes, ...props }: ThreadProps) {
  const [liked, setLiked] = useState(initialLiked)
  const likeDelta = Number(liked) - Number(initialLiked)

  return (
    <Thread
      {...props}
      liked={liked}
      likes={likes + likeDelta}
      onLikePress={() => setLiked((current) => !current)}
    />
  )
}

const meta = {
  title: "UI/Thread",
  component: ThreadStory,
  args: {
    avatar: { uri: "https://i.pravatar.cc/100?img=12" },
    username: "zuck",
    verified: true,
    timeAgo: "33m",
    content: "10 million sign ups in seven hours.",
    likes: 112,
    liked: false,
  },
} satisfies Meta<typeof ThreadStory>

export default meta

type Story = StoryObj<typeof meta>

const image = { uri: "https://picsum.photos/seed/threadly-clouds/800/600" }
const replyAvatars = [
  { uri: "https://i.pravatar.cc/60?img=47" },
  { uri: "https://i.pravatar.cc/60?img=15" },
]

export const ImageWithReplies: Story = {
  args: { image, replies: 26, replyAvatars },
}

export const ImageOnly: Story = {
  args: { image },
}

export const TextWithReplies: Story = {
  args: { replies: 26, replyAvatars },
}

export const TextOnly: Story = {}
