import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { fn } from "storybook/test"

import { DiscoverSidebar } from "@/components/shared/discover-sidebar"

const meta = {
  title: "Layout/DiscoverSidebar",
  component: DiscoverSidebar,
  parameters: { layout: "centered" },
  args: {
    trendingTopics: [
      {
        id: "t1",
        title: "Cody Nam Võ tổ chức fan meeting",
        summary: "Tại Hà Nội, nam ca sĩ giao lưu và tẩy trang trên sân khấu fan meeting No Filter",
        postCount: "3K",
      },
      {
        id: "t2",
        title: "It's Charles diễn tại concert",
        summary: "Khán giả khen ngợi diện mạo và phong cách của It's Charles tại concert ATVNCG",
        postCount: "710",
      },
      {
        id: "t3",
        title: "ADOR công bố kế hoạch cho NewJeans",
        summary: "Haerin và Hyein dự kiến ra album mới, Minji đóng phim còn Hanni solo",
        postCount: "9K",
      },
      {
        id: "t4",
        title: "Fan bình chọn cho nhóm LNGSHOT",
        summary: "Người hâm mộ tích cực bình chọn cho nhóm LNGSHOT tại giải thưởng Golden Disc",
        postCount: "5K",
      },
    ],
    suggestedAccounts: [
      {
        id: "a1",
        avatarUrl: "https://i.pravatar.cc/120?img=45",
        userName: "nhukrysta_l",
        displayName: "Nguyễn Quỳnh Như",
        bio: "made of matcha latte & coffee.",
        followersLabel: "636 người theo dõi",
      },
      {
        id: "a2",
        avatarUrl: "https://i.pravatar.cc/120?img=33",
        userName: "eby.abigail",
        displayName: "Hương Câu Chuyện Của Tôi",
        followersLabel: "21,7K người theo dõi",
      },
    ],
    onSearchChange: fn(),
    onApplyFilters: fn(),
    onSelectFilterField: fn(),
    onTopicSelect: fn(),
    onShowMore: fn(),
    onFollow: fn(),
  },
  tags: ["autodocs"],
} satisfies Meta<typeof DiscoverSidebar>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithActiveFilter: Story = {
  args: { filters: { exactMatch: false, fromProfile: "nhukrysta_l" } },
}
