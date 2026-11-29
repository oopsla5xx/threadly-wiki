import { LikeButton } from "@/components/ui/like-button"
import { ProfilePicture } from "@/components/ui/profile-picture"
import { Text } from "@/components/ui/text"
import { cn } from "@/lib/utils"
import { Ellipsis, MessageCircle, Repeat2, Send } from "lucide-react-native"
import type { ReactNode } from "react"
import { Image, Pressable, View, type ImageSourcePropType, type PressableProps } from "react-native"
import Svg, { Path } from "react-native-svg"

const ICON_SIZE = 22
const ICON_STROKE_WIDTH = 2.5
const ICON_COLOR = "#000000"
const AVATAR_SIZE = 40
const REPLY_AVATAR_SIZE = 20

type ThreadProps = {
  avatar: ImageSourcePropType
  username: string
  timeAgo: string
  content: string
  likes: number
  image?: ImageSourcePropType
  replies?: number
  replyAvatars?: readonly ImageSourcePropType[]
  liked?: boolean
  verified?: boolean
  onLikePress?: PressableProps["onPress"]
  onCommentPress?: PressableProps["onPress"]
  onRepostPress?: PressableProps["onPress"]
  onSharePress?: PressableProps["onPress"]
  onMorePress?: PressableProps["onPress"]
  className?: string
}

function VerifiedBadge({ size = 16 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" accessibilityLabel="Verified">
      <Path
        d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"
        fill="#5B8DEF"
        stroke="#5B8DEF"
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <Path
        d="m8.5 12.2 2.5 2.5 4.5-4.7"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  )
}

function ActionButton({
  label,
  onPress,
  children,
}: {
  label: string
  onPress?: PressableProps["onPress"]
  children: ReactNode
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={8}
      onPress={onPress}
      className="items-center justify-center active:opacity-70"
    >
      {children}
    </Pressable>
  )
}

function Thread({
  avatar,
  username,
  timeAgo,
  content,
  likes,
  image,
  replies = 0,
  replyAvatars = [],
  liked = false,
  verified = false,
  onLikePress,
  onCommentPress,
  onRepostPress,
  onSharePress,
  onMorePress,
  className,
}: ThreadProps) {
  const hasReplies = replies > 0
  const visibleReplyAvatars = replyAvatars.slice(0, 2)
  const stats = [
    hasReplies ? `${replies} ${replies === 1 ? "reply" : "replies"}` : null,
    `${likes} ${likes === 1 ? "like" : "likes"}`,
  ]
    .filter(Boolean)
    .join(" \u2022 ")

  return (
    <View
      className={cn("w-full flex-row gap-3 border-b border-neutral-200 px-4 pb-3 pt-3", className)}
    >
      <View className="items-center" style={{ width: AVATAR_SIZE }}>
        <ProfilePicture
          source={avatar}
          size={AVATAR_SIZE}
          accessibilityLabel={`${username} profile picture`}
        />
        {hasReplies ? (
          <>
            <View className="mt-2 w-0.5 flex-1 rounded-full bg-neutral-200" />
            {visibleReplyAvatars.length > 0 ? (
              <View className="mt-1 flex-row">
                {visibleReplyAvatars.map((source, index) => (
                  <ProfilePicture
                    key={index}
                    source={source}
                    size={REPLY_AVATAR_SIZE}
                    accessibilityLabel="Replier profile picture"
                    className={cn("rounded-full border border-white", index > 0 && "-ml-1.5")}
                  />
                ))}
              </View>
            ) : null}
          </>
        ) : null}
      </View>

      <View className="flex-1">
        <View className="flex-row items-center gap-1.5">
          <Text className="shrink text-base font-bold" numberOfLines={1}>
            {username}
          </Text>
          {verified ? <VerifiedBadge /> : null}
          <View className="flex-1" />
          <Text className="text-base text-neutral-400">{timeAgo}</Text>
          <ActionButton label="More" onPress={onMorePress}>
            <Ellipsis size={ICON_SIZE} strokeWidth={ICON_STROKE_WIDTH} color={ICON_COLOR} />
          </ActionButton>
        </View>

        <Text className="mt-0.5 text-base leading-6">{content}</Text>

        {image ? (
          <Image
            source={image}
            accessibilityIgnoresInvertColors
            resizeMode="cover"
            className="mt-2 w-full rounded-xl bg-muted"
            style={{ aspectRatio: 4 / 3 }}
          />
        ) : null}

        <View className="mt-3 flex-row items-center gap-5">
          <LikeButton liked={liked} size={ICON_SIZE} onPress={onLikePress} />
          <ActionButton label="Comment" onPress={onCommentPress}>
            <MessageCircle size={ICON_SIZE} strokeWidth={ICON_STROKE_WIDTH} color={ICON_COLOR} />
          </ActionButton>
          <ActionButton label="Repost" onPress={onRepostPress}>
            <Repeat2 size={ICON_SIZE} strokeWidth={ICON_STROKE_WIDTH} color={ICON_COLOR} />
          </ActionButton>
          <ActionButton label="Share" onPress={onSharePress}>
            <Send size={ICON_SIZE} strokeWidth={ICON_STROKE_WIDTH} color={ICON_COLOR} />
          </ActionButton>
        </View>

        <Text className="mt-2 text-base text-neutral-400">{stats}</Text>
      </View>
    </View>
  )
}

export { Thread }
export type { ThreadProps }
