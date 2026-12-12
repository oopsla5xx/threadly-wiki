import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { fn } from "storybook/test"

import { ThreadPost } from "@/components/ui/thread-post"

const images = [
  { src: "/thread-post/galaxy.png", alt: "Milky Way over a dark horizon" },
  { src: "/thread-post/milky-way.png", alt: "Milky Way band across the night sky" },
  { src: "/thread-post/galaxy.png", alt: "Milky Way over a dark horizon" },
]

const meta = {
  title: "Feed/ThreadPost",
  component: ThreadPost,
  parameters: { layout: "padded" },
  args: {
    avatarUrl: "https://i.pravatar.cc/120?img=47",
    userName: "user name",
    time: "16h",
    verified: true,
    content:
      "and that government of the people, by the people, for the people, shall not perish from the earth.",
    images,
    commentCount: 120,
    onMore: fn(),
    onLike: fn(),
    onComment: fn(),
    onRepost: fn(),
    onShare: fn(),
    onViewActivity: fn(),
  },
  tags: ["autodocs"],
} satisfies Meta<typeof ThreadPost>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const TextOnly: Story = {
  args: { images: [], verified: false, commentCount: undefined },
}
