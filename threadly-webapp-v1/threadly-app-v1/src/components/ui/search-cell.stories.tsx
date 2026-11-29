import { SearchCell, type SearchCellProps } from "@/components/ui/search-cell"
import type { Meta, StoryObj } from "@storybook/react-native"
import { useState } from "react"

function SearchCellStory({ following: initialFollowing = false, ...props }: SearchCellProps) {
  const [following, setFollowing] = useState(initialFollowing)

  return (
    <SearchCell
      key={String(initialFollowing)}
      {...props}
      following={following}
      onFollowPress={() => setFollowing((current) => !current)}
    />
  )
}

const meta = {
  title: "UI/SearchCell",
  component: SearchCellStory,
  args: {
    avatar: { uri: "https://i.pravatar.cc/100?img=32" },
    username: "iamnalimov",
    displayName: "Who are you?",
    followers: "49 followers",
    following: false,
  },
} satisfies Meta<typeof SearchCellStory>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Following: Story = {
  args: { following: true },
}

export const WithoutDisplayName: Story = {
  args: { displayName: undefined },
}
