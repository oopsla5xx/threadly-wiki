import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { fn } from "storybook/test"

import { ReplyInput } from "@/components/ui/reply-input"

const meta = {
  title: "Feed/ReplyInput",
  component: ReplyInput,
  parameters: {
    layout: "fullscreen",
  },
  args: {
    onChange: fn(),
  },
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-[980px] border-y border-border">
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
} satisfies Meta<typeof ReplyInput>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    placeholder: "Reply to babda...",
  },
}

export const Korean: Story = {
  args: {
    placeholder: "babda님에게 답장하기...",
  },
}

export const WithText: Story = {
  args: {
    placeholder: "Reply to babda...",
    defaultValue: "Thanks for sharing this.",
  },
}
