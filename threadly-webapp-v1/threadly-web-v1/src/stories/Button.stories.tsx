import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { fn } from "storybook/test"

import {
  Button,
  type ButtonDesignSize,
  type ButtonDesignType,
  type ButtonMode,
} from "@/components/ui/button"

const sizes: ButtonDesignSize[] = ["small", "medium", "large"]
const types: ButtonDesignType[] = ["normal", "accent", "warning"]
const modes: ButtonMode[] = ["light", "dark"]

const meta = {
  title: "UI/Button",
  component: Button,
  parameters: {
    layout: "centered",
  },
  args: {
    children: "Button",
    onClick: fn(),
  },
  argTypes: {
    designSize: {
      control: "select",
      options: sizes,
    },
    designType: {
      control: "select",
      options: types,
    },
    mode: {
      control: "select",
      options: modes,
    },
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    designSize: "medium",
    designType: "normal",
    mode: "light",
  },
}

export const FigmaMatrix: Story = {
  parameters: {
    layout: "padded",
  },
  render: () => (
    <div className="grid grid-cols-3 overflow-hidden rounded-lg border border-border">
      {modes.flatMap((mode) =>
        sizes.flatMap((designSize) =>
          types.map((designType) => (
            <div
              className="flex min-w-32 items-center justify-center border-b border-r border-border p-6 last:border-r-0"
              key={`${mode}-${designSize}-${designType}`}
            >
              <Button
                designSize={designSize}
                designType={designType}
                mode={mode}
              >
                Button
              </Button>
            </div>
          )),
        ),
      )}
    </div>
  ),
}

