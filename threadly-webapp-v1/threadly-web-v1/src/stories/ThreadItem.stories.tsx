import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { fn } from "storybook/test"

import { ThreadItem } from "@/components/ui/thread-item"

const handlers = {
  onMore: fn(),
  onLike: fn(),
  onComment: fn(),
  onRepost: fn(),
  onShare: fn(),
  onBookmark: fn(),
}

const meta = {
  title: "Feed/ThreadItem",
  component: ThreadItem,
  parameters: { layout: "padded" },
  args: {
    userName: "sochill.100",
    community: "Shopee VIP",
    time: "22 giờ",
    avatarUrl: "https://i.pravatar.cc/120?img=44",
    content:
      "Ai dùng ShopeeVIP cho t xin tips bào cực mạnh với. Sắp sale 12/12 muốn mua 1 đống đồ =))",
    likeCount: "4,9K",
    commentCount: 176,
    repostCount: 401,
    shareCount: 670,
    showBookmark: true,
    showThreadLine: true,
    ...handlers,
  },
  tags: ["autodocs"],
} satisfies Meta<typeof ThreadItem>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithoutAvatar: Story = {
  args: {
    userName: "ngoc.doannn",
    community: undefined,
    time: "14 giờ",
    avatarUrl: undefined,
    content:
      "Ngày thường nếu muốn mua đồ cứ bỏ vô giỏ đi.\nLúc này charge đi. Charge thì mã đó sẽ lưu trong ví trong tầm 10p và mua cái khác vẫn đc áp.",
    likeCount: "1,9K",
    commentCount: 14,
    repostCount: 105,
    shareCount: 380,
    showThreadLine: false,
  },
}

export const Conversation: Story = {
  render: (args) => (
    <div className="max-w-xl border-b border-border">
      <ThreadItem {...args} />
      <ThreadItem
        {...args}
        userName="ngoc.doannn"
        community={undefined}
        time="14 giờ"
        avatarUrl={undefined}
        content="Ngày thường nếu muốn mua đồ cứ bỏ vô giỏ đi. Lướt ra lướt vô nó sẽ pop up lên 1 vid có mã giảm sâu."
        likeCount="1,9K"
        commentCount={14}
        repostCount={105}
        shareCount={380}
        showThreadLine={false}
      />
    </div>
  ),
}
