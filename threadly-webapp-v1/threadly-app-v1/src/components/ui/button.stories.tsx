import type { Meta, StoryObj } from "@storybook/react-native"
import { Button, type ButtonProps } from "@/components/ui/button"
import { Text } from "@/components/ui/text"

type ButtonStoryProps = Pick<ButtonProps, "variant" | "size" | "disabled" | "onPress"> & {
  label: string
}

function ButtonStory({ label, ...props }: ButtonStoryProps) {
  return (
    <Button {...props}>
      <Text>{label}</Text>
    </Button>
  )
}

const meta = {
  title: "UI/Button",
  component: ButtonStory,
  args: {
    label: "Continue",
    variant: "default",
    size: "default",
    disabled: false,
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "destructive", "outline", "secondary", "ghost", "link"],
    },
    size: {
      control: "select",
      options: ["default", "sm", "lg", "icon"],
    },
    onPress: { action: "pressed" },
  },
} satisfies Meta<typeof ButtonStory>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Outline: Story = {
  args: { variant: "outline" },
}

export const Disabled: Story = {
  args: { disabled: true },
}
