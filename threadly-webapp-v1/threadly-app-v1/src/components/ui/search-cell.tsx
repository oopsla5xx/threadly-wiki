import { Button } from "@/components/ui/button"
import { ProfilePicture } from "@/components/ui/profile-picture"
import { Text } from "@/components/ui/text"
import { cn } from "@/lib/utils"
import { View, type ImageSourcePropType, type PressableProps } from "react-native"

const AVATAR_SIZE = 40

type SearchCellProps = {
  avatar: ImageSourcePropType
  username: string
  displayName?: string
  followers: string
  following?: boolean
  followLabel?: string
  followingLabel?: string
  onFollowPress?: PressableProps["onPress"]
  className?: string
}

function SearchCell({
  avatar,
  username,
  displayName,
  followers,
  following = false,
  followLabel = "Follow",
  followingLabel = "Following",
  onFollowPress,
  className,
}: SearchCellProps) {
  return (
    <View className={cn("w-full flex-row items-start gap-3 px-4 py-3", className)}>
      <ProfilePicture
        source={avatar}
        size={AVATAR_SIZE}
        accessibilityLabel={`${username} profile picture`}
      />
      <View className="flex-1">
        <Text className="text-base font-bold" numberOfLines={1}>
          {username}
        </Text>
        {displayName ? (
          <Text className="text-base text-neutral-400" numberOfLines={1}>
            {displayName}
          </Text>
        ) : null}
        <Text className="mt-1 text-base">{followers}</Text>
      </View>
      <Button
        variant="outline"
        accessibilityState={{ selected: following }}
        onPress={onFollowPress}
        className="h-10 w-28 rounded-xl border-neutral-200 shadow-none"
      >
        <Text className={cn("text-base font-semibold", following && "text-neutral-400")}>
          {following ? followingLabel : followLabel}
        </Text>
      </Button>
    </View>
  )
}

export { SearchCell }
export type { SearchCellProps }
