import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { fn } from "storybook/test"

import { ProfileCard } from "@/components/ui/profile-card"

const profiles = [
  {
    avatarUrl: "https://i.pravatar.cc/320?img=47",
    userName: "user name",
    subtitle: "Happiness",
  },
  {
    avatarUrl: "https://i.pravatar.cc/320?img=32",
    userName: "Alex Morgan",
    subtitle: "Designing",
  },
  {
    avatarUrl: "https://i.pravatar.cc/320?img=12",
    userName: "Mina Park",
    subtitle: "Exploring",
  },
]

const meta = {
  title: "UI/ProfileCard",
  component: ProfileCard,
  parameters: {
    layout: "centered",
  },
  args: {
    ...profiles[0],
    avatarAlt: "Profile avatar",
    onClose: fn(),
    onFollow: fn(),
  },
  tags: ["autodocs"],
} satisfies Meta<typeof ProfileCard>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const RandomProfiles: Story = {
  parameters: {
    layout: "padded",
  },
  render: () => (
    <div className="flex flex-wrap justify-center gap-6 bg-muted p-8">
      {profiles.map((profile) => (
        <ProfileCard
          key={profile.avatarUrl}
          {...profile}
          avatarAlt={`${profile.userName} avatar`}
          onClose={fn()}
          onFollow={fn()}
        />
      ))}
    </div>
  ),
}
