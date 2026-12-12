import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { fn } from "storybook/test"

import { Sidebar } from "@/components/shared/sidebar"

const meta = {
  title: "Layout/Sidebar",
  component: Sidebar,
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <div className="h-screen">
        <Story />
      </div>
    ),
  ],
  args: {
    activeId: "home",
    navItems: [
      { id: "home", label: "Dành cho bạn", icon: "home" },
      { id: "search", label: "Tìm kiếm", icon: "search" },
      { id: "messages", label: "Tin nhắn", icon: "messages" },
      { id: "activity", label: "Hoạt động", icon: "activity" },
      { id: "profile", label: "Trang cá nhân", icon: "profile" },
      { id: "insights", label: "Thông tin chi tiết", icon: "insights" },
    ],
    feedItems: [
      { id: "following", label: "Đang theo dõi" },
      { id: "saved", label: "Đã lưu", icon: "saved" },
      { id: "liked", label: "Đã thích", icon: "liked" },
      { id: "hidden", label: "Bài viết tự hủy", trailingIcon: "hidden" },
      { id: "archive", label: "Lưu trữ", icon: "archive" },
      { id: "internship", label: "internship ho chi minh" },
    ],
    onSelect: fn(),
    onEditFeeds: fn(),
    onNewThread: fn(),
    onMenu: fn(),
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Sidebar>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const FeedSelected: Story = {
  args: { activeId: "saved" },
}
