import { Button, type ButtonProps } from "@/components/ui/button"
import { Text } from "@/components/ui/text"
import { cn } from "@/lib/utils"

type FollowingButtonProps = Omit<ButtonProps, "children" | "variant" | "size"> & {
  following: boolean
  followLabel?: string
  followingLabel?: string
}

function FollowingButton({
  following,
  followLabel = "Follow",
  followingLabel = "Following",
  className,
  ...props
}: FollowingButtonProps) {
  return (
    <Button
      {...props}
      variant={following ? "outline" : "default"}
      className={cn("h-9 w-full rounded-lg shadow-none", className)}
    >
      <Text>{following ? followingLabel : followLabel}</Text>
    </Button>
  )
}

export { FollowingButton }
export type { FollowingButtonProps }
