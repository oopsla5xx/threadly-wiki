import { cn } from "@/lib/utils"
import { Heart } from "lucide-react-native"
import { Pressable, type PressableProps } from "react-native"

const LIKED_COLOR = "#D94848"
const UNLIKED_COLOR = "#000000"

type LikeButtonProps = Omit<PressableProps, "children"> & {
  liked: boolean
  size?: number
  className?: string
}

function LikeButton({ liked, size = 28, className, ...props }: LikeButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={liked ? "Unlike" : "Like"}
      accessibilityState={{ selected: liked }}
      hitSlop={8}
      className={cn("items-center justify-center active:opacity-70", className)}
      {...props}
    >
      <Heart
        size={size}
        strokeWidth={liked ? 0 : 2.5}
        strokeLinejoin="round"
        color={liked ? LIKED_COLOR : UNLIKED_COLOR}
        fill={liked ? LIKED_COLOR : "none"}
      />
    </Pressable>
  )
}

export { LikeButton }
export type { LikeButtonProps }
