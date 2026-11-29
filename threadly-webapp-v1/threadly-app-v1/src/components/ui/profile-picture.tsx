import { cn } from "@/lib/utils"
import { Plus } from "lucide-react-native"
import {
  Image,
  Pressable,
  View,
  type ImageSourcePropType,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from "react-native"

type ProfilePictureProps = {
  source: ImageSourcePropType
  size?: number
  showAddBadge?: boolean
  onAddPress?: PressableProps["onPress"]
  accessibilityLabel?: string
  className?: string
  style?: StyleProp<ViewStyle>
}

function ProfilePicture({
  source,
  size = 96,
  showAddBadge = false,
  onAddPress,
  accessibilityLabel = "Profile picture",
  className,
  style,
}: ProfilePictureProps) {
  const badgeSize = Math.round(size * 0.38)
  const badgeRing = Math.max(2, Math.round(size * 0.04))
  const badgeOffset = -Math.round(size * 0.03)

  return (
    <View className={cn("relative", className)} style={[{ width: size, height: size }, style]}>
      <Image
        source={source}
        accessibilityLabel={accessibilityLabel}
        className="rounded-full bg-muted"
        style={{ width: size, height: size }}
      />
      {showAddBadge ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Add"
          hitSlop={8}
          onPress={onAddPress}
          className="absolute items-center justify-center rounded-full border-white bg-black active:opacity-70"
          style={{
            width: badgeSize,
            height: badgeSize,
            borderWidth: badgeRing,
            right: badgeOffset,
            bottom: badgeOffset,
          }}
        >
          <Plus size={badgeSize * 0.6} strokeWidth={2.5} color="#FFFFFF" />
        </Pressable>
      ) : null}
    </View>
  )
}

export { ProfilePicture }
export type { ProfilePictureProps }
