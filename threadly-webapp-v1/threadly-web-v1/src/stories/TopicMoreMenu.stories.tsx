import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { TopicMoreMenu } from "@/components/ui/topic-more-menu"

const meta = {
  title: "UI/TopicMoreMenu",
  component: TopicMoreMenu,
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof TopicMoreMenu>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
