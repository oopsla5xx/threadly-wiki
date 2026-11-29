import "../global.css"

import AsyncStorage from "@react-native-async-storage/async-storage"
import type { View } from "@storybook/react-native"

const { view } = require("./storybook.requires") as { view: View }

const StorybookUIRoot = view.getStorybookUI({
  storage: {
    getItem: AsyncStorage.getItem,
    setItem: AsyncStorage.setItem,
  },
})

export default StorybookUIRoot
