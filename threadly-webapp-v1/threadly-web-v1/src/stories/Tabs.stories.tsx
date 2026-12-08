import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { fn } from "storybook/test"

import { Tabs } from "@/components/ui/tabs"

const meta = {
  title: "UI/Tabs",
  component: Tabs,
  parameters: { layout: "padded" },
  args: {
    "aria-label": "Hồ sơ",
    defaultValue: "media",
    items: [
      { value: "threads", label: "Cuộc trò chuyện" },
      { value: "replies", label: "Câu trả lời" },
      { value: "media", label: "File phương tiện" },
      { value: "reposts", label: "Bài đăng lại" },
    ],
    onValueChange: fn(),
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Tabs>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithDisabledTab: Story = {
  args: {
    items: [
      { value: "threads", label: "Cuộc trò chuyện" },
      { value: "replies", label: "Câu trả lời", disabled: true },
      { value: "media", label: "File phương tiện" },
      { value: "reposts", label: "Bài đăng lại" },
    ],
  },
}
