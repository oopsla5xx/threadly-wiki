import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { fn } from "storybook/test"

import { NewThreadModal } from "@/components/ui/new-thread-modal"

const trigger = (
  <button
    type="button"
    className="h-10 rounded-full bg-foreground px-6 text-base font-semibold text-background"
  >
    Đăng
  </button>
)

const meta = {
  title: "Feed/NewThreadModal",
  component: NewThreadModal,
  parameters: { layout: "centered" },
  args: {
    trigger,
    userName: "leeq_19",
    onSubmit: fn(),
    onOpenChange: fn(),
  },
  tags: ["autodocs"],
} satisfies Meta<typeof NewThreadModal>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const OpenByDefault: Story = {
  args: { defaultOpen: true },
}

export const WithAvatar: Story = {
  args: { avatarUrl: "https://i.pravatar.cc/120?img=47", defaultOpen: true },
}
