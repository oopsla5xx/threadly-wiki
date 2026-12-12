import { Button } from "@/components/ui/button"
import { ProfilePicture } from "@/components/ui/profile-picture"
import { Text } from "@/components/ui/text"
import { cn } from "@/lib/utils"
import { Hand, UserRound } from "lucide-react-native"
import { View, type ImageSourcePropType, type PressableProps } from "react-native"

const AVATAR_SIZE = 40
const BADGE_SIZE = 22
const BADGE_RING = 2

type ActivityCellType = "follow" | "request"

type ActivityCellProps = {
  type: ActivityCellType
  avatar: ImageSourcePropType
  username: string
  timeAgo: string
  message?: string
  followLabel?: string
  confirmLabel?: string
  hideLabel?: string
  onFollowPress?: PressableProps["onPress"]
  onConfirmPress?: PressableProps["onPress"]
  onHidePress?: PressableProps["onPress"]
  className?: string
}

const BADGE_COLORS: Record<ActivityCellType, string> = {
  follow: "#6B3FE0",
  request: "#F2C037",
}

function ActivityBadge({ type }: { type: ActivityCellType }) {
  const Icon = type === "follow" ? UserRound : Hand

  return (
    <View
      className="absolute items-center justify-center rounded-full border-white"
      style={{
        width: BADGE_SIZE,
        height: BADGE_SIZE,
        borderWidth: BADGE_RING,
        right: -BADGE_RING * 2,
        bottom: -BADGE_RING * 2,
        backgroundColor: BADGE_COLORS[type],
      }}
    >
      <Icon size={12} strokeWidth={2} color="#FFFFFF" fill="#FFFFFF" />
    </View>
  )
}

function CellButton({
  label,
  onPress,
  className,
}: {
  label: string
  onPress?: PressableProps["onPress"]
  className?: string
}) {
  return (
    <Button
      variant="outline"
      onPress={onPress}
      className={cn("h-9 rounded-xl border-neutral-200 shadow-none", className)}
    >
      <Text className="text-base font-semibold">{label}</Text>
    </Button>
  )
}

function ActivityCell({
  type,
  avatar,
  username,
  timeAgo,
  message = "Followed you",
  followLabel = "Follow",
  confirmLabel = "Confirm",
  hideLabel = "Hide",
  onFollowPress,
  onConfirmPress,
  onHidePress,
  className,
}: ActivityCellProps) {
  return (
    <View className={cn("w-full flex-row items-center gap-3 px-4 py-2", className)}>
      <View style={{ width: AVATAR_SIZE, height: AVATAR_SIZE }}>
        <ProfilePicture
          source={avatar}
          size={AVATAR_SIZE}
          accessibilityLabel={`${username} profile picture`}
        />
        <ActivityBadge type={type} />
      </View>

      <View className="flex-1 shrink">
        <View className="flex-row items-baseline gap-1.5">
          <Text className="shrink text-base font-bold" numberOfLines={1}>
            {username}
          </Text>
          <Text className="text-base text-neutral-400">{timeAgo}</Text>
        </View>
        <Text className="text-base text-neutral-400" numberOfLines={1}>
          {message}
        </Text>
      </View>

      {type === "follow" ? (
        <CellButton label={followLabel} onPress={onFollowPress} className="w-28" />
      ) : (
        <View className="flex-row gap-2">
          <CellButton label={confirmLabel} onPress={onConfirmPress} className="w-24" />
          <CellButton label={hideLabel} onPress={onHidePress} className="w-20" />
        </View>
      )}
    </View>
  )
}

export { ActivityCell }
export type { ActivityCellProps, ActivityCellType }
