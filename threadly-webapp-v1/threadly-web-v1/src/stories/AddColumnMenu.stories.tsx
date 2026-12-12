import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { fn } from "storybook/test"

import { AddColumnMenu } from "@/components/ui/add-column-menu"

const meta = {
  title: "UI/AddColumnMenu",
  component: AddColumnMenu,
  parameters: { layout: "centered" },
  decorators: [
    (Story) => (
      <div className="flex min-h-[420px] min-w-[320px] items-start justify-end">
        <Story />
      </div>
    ),
  ],
  args: {
    items: [
      { id: "search", label: "Tìm kiếm", onSelect: fn() },
      { id: "activity", label: "Hoạt động", onSelect: fn() },
      { id: "profile", label: "Trang cá nhân", onSelect: fn() },
      { id: "details", label: "Thông tin chi tiết", onSelect: fn() },
      { id: "feeds", label: "Bảng feed khác", hasSubmenu: true, onSelect: fn() },
    ],
  },
  tags: ["autodocs"],
} satisfies Meta<typeof AddColumnMenu>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
