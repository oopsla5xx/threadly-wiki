import type { Meta, StoryObj } from "@storybook/react-native"
import { Text } from "@/components/ui/text"
import { View } from "react-native"

type TextStoryProps = {
  content: string
  variant: NonNullable<React.ComponentProps<typeof Text>["variant"]>
}

function TextStory({ content, variant }: TextStoryProps) {
  return (
    <View className="max-w-sm p-4">
      <Text variant={variant}>{content}</Text>
    </View>
  )
}

const meta = {
  title: "UI/Text",
  component: TextStory,
  args: {
    content: "Threadly brings thoughtful conversations together.",
    variant: "default",
  },
  argTypes: {
    variant: {
      control: "select",
      options: [
        "default",
        "h1",
        "h2",
        "h3",
        "h4",
        "p",
        "blockquote",
        "code",
        "lead",
        "large",
        "small",
        "muted",
      ],
    },
  },
} satisfies Meta<typeof TextStory>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Heading: Story = {
  args: { variant: "h2", content: "A thoughtful thread" },
}

export const Muted: Story = {
  args: { variant: "muted", content: "Posted a few minutes ago" },
}
