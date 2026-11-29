import { Text } from "@/components/ui/text"
import { cn } from "@/lib/utils"
import { Image, View, type ImageSourcePropType } from "react-native"

type FollowingStatsAvatar = {
  id: string
  source: ImageSourcePropType
}

type FollowingStatsProps = {
  avatars: readonly FollowingStatsAvatar[]
  followers: string
  website?: string
  className?: string
}

function FollowingStats({ avatars, followers, website, className }: FollowingStatsProps) {
  const visibleAvatars = avatars.slice(0, 3)

  return (
    <View className={cn("flex-row items-center", className)}>
      {visibleAvatars.length > 0 ? (
        <View className="mr-2 flex-row">
          {visibleAvatars.map((avatar, index) => (
            <Image
              key={avatar.id}
              source={avatar.source}
              accessible={false}
              className={cn(
                "size-6 rounded-full border border-background bg-muted",
                index > 0 && "-ml-1.5",
              )}
            />
          ))}
        </View>
      ) : null}
      <Text className="shrink text-lg leading-6 text-neutral-400">
        {followers}
        {website ? ` \u2022 ${website}` : null}
      </Text>
    </View>
  )
}

export { FollowingStats }
export type { FollowingStatsAvatar, FollowingStatsProps }
