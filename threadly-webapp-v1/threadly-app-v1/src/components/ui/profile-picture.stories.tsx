import { ProfilePicture, type ProfilePictureProps } from "@/components/ui/profile-picture"
import type { Meta, StoryObj } from "@storybook/react-native"

const meta = {
  title: "UI/ProfilePicture",
  component: ProfilePicture,
  args: {
    source: { uri: "https://i.pravatar.cc/300?img=12" },
    size: 96,
  },
} satisfies Meta<ProfilePictureProps>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithAddBadge: Story = {
  args: { showAddBadge: true },
}
