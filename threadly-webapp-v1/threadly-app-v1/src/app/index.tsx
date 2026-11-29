import { Redirect } from "expo-router"

export default function Index() {
  const href = process.env.EXPO_PUBLIC_STORYBOOK_ENABLED === "true" ? "/storybook" : "/(tabs)/home"

  return <Redirect href={href} />
}
