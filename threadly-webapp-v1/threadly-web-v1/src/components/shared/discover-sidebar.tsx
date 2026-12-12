"use client"

import { Search } from "lucide-react"

import { FollowRecommendCard } from "@/components/ui/follow-recommend-card"
import {
  SearchFilterPopover,
  type SearchFilterField,
  type SearchFilters,
} from "@/components/ui/search-filter-popover"
import { cn } from "@/lib/utils"

export interface TrendingTopic {
  id: string
  title: string
  summary: string
  postCount: string
}

export interface SuggestedAccount {
  id: string
  avatarUrl: string
  userName: string
  displayName: string
  bio?: string
  followersLabel: string
}

export interface DiscoverSidebarProps {
  trendingTopics: TrendingTopic[]
  suggestedAccounts: SuggestedAccount[]
  searchPlaceholder?: string
  trendingTitle?: string
  trendingDescription?: string
  showMoreLabel?: string
  suggestionsTitle?: string
  followLabel?: string
  postCountLabel?: string
  onSearchChange?: (query: string) => void
  filters?: SearchFilters
  onApplyFilters?: (filters: SearchFilters) => void
  onSelectFilterField?: (field: SearchFilterField) => void
  onTopicSelect?: (id: string) => void
  onShowMore?: () => void
  onFollow?: (id: string) => void
  className?: string
}

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"

export function DiscoverSidebar({
  trendingTopics,
  suggestedAccounts,
  searchPlaceholder = "Tìm kiếm",
  trendingTitle = "Đang thịnh hành",
  trendingDescription = "Những gì mọi người đang bàn luận, do AI tóm tắt",
  showMoreLabel = "Hiển thị thêm",
  suggestionsTitle = "Gợi ý theo dõi",
  followLabel = "Theo dõi",
  postCountLabel = "bài viết",
  onSearchChange,
  filters,
  onApplyFilters,
  onSelectFilterField,
  onTopicSelect,
  onShowMore,
  onFollow,
  className,
}: DiscoverSidebarProps) {
  return (
    <aside className={cn("w-[300px] bg-background px-1 py-3 text-foreground", className)}>
      <form
        role="search"
        onSubmit={(event) => event.preventDefault()}
        className="flex h-12 items-center gap-2 rounded-full bg-muted px-4 focus-within:ring-2 focus-within:ring-ring"
      >
        <Search aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" strokeWidth={1.8} />
        <input
          type="search"
          aria-label={searchPlaceholder}
          placeholder={searchPlaceholder}
          onChange={(event) => onSearchChange?.(event.target.value)}
          className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
        />
        <SearchFilterPopover
          value={filters}
          onApply={onApplyFilters}
          onSelectField={onSelectFilterField}
        />
      </form>

      <section aria-labelledby="discover-trending" className="mt-8 px-3.5">
        <h2 id="discover-trending" className="inline-block rounded-md bg-yellow-300 px-2 py-0.5 text-lg font-semibold leading-6 text-neutral-900">
          {trendingTitle}
        </h2>
        <p className="mt-1 text-sm leading-5 text-muted-foreground">{trendingDescription}</p>

        <ul className="mt-4 space-y-6">
          {trendingTopics.map((topic) => (
            <li key={topic.id}>
              <button
                type="button"
                onClick={() => onTopicSelect?.(topic.id)}
                className={cn("block w-full rounded-lg text-left", focusRing)}
              >
                <span className="block text-base font-semibold leading-6">{topic.title}</span>
                <span className="mt-0.5 line-clamp-2 block text-sm leading-5 text-muted-foreground">
                  {topic.summary}
                </span>
                <span className="mt-2 inline-block rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
                  {topic.postCount} {postCountLabel}
                </span>
              </button>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={onShowMore}
          className={cn("mt-6 rounded text-base text-muted-foreground hover:text-foreground", focusRing)}
        >
          {showMoreLabel}
        </button>
      </section>

      <section aria-labelledby="discover-suggestions" className="mt-9">
        <h2 id="discover-suggestions" className="px-3.5 text-lg font-semibold">
          {suggestionsTitle}
        </h2>
        <ul className="mt-3">
          {suggestedAccounts.map((account) => (
            <li key={account.id}>
              <FollowRecommendCard
                avatarUrl={account.avatarUrl}
                userName={account.userName}
                role={account.displayName}
                bio={account.bio ? [account.bio] : []}
                followersLabel={account.followersLabel}
                actionLabel={followLabel}
                onAction={() => onFollow?.(account.id)}
                divider={false}
                className="bg-transparent px-3.5"
              />
            </li>
          ))}
        </ul>
      </section>
    </aside>
  )
}
