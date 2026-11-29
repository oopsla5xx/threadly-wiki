import type { Preview } from "@storybook/react-native"

const preview: Preview = {
  parameters: {
    layout: "centered",
    backgrounds: {
      default: "light",
      values: [
        { name: "light", value: "#ffffff" },
        { name: "dark", value: "#171717" },
      ],
    },
  },
}

export default preview
