import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { fn } from "storybook/test"

import { Profile, type ProfileStatus } from "@/components/ui/profile"

const avatarUrl = "https://i.pravatar.cc/240?img=47"
const statuses: Array<ProfileStatus | undefined> = [
  undefined,
  "add",
  "user",
  "reply",
  "like",
  "star",
]

const meta = {
  title: "UI/Profile",
  component: Profile,
  parameters: {
    layout: "centered",
  },
  args: {
    avatarUrl,
    avatarAlt: "Profile avatar",
    onStatusClick: fn(),
  },
  argTypes: {
    status: {
      control: "select",
      options: statuses,
    },
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Profile>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const FigmaStates: Story = {
  parameters: {
    layout: "padded",
  },
  render: () => (
    <div className="grid grid-cols-6 items-center gap-16 bg-background px-8 py-10">
      {statuses.map((status) => (
        <Profile
          key={status ?? "default"}
          avatarUrl={avatarUrl}
          avatarAlt="Profile avatar"
          status={status}
          onStatusClick={fn()}
        />
      ))}
    </div>
  ),
}
