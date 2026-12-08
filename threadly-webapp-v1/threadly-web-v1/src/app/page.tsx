import { TopicMoreMenu } from "@/components/ui/topic-more-menu"

export default function Home() {
  return (
    <main className="min-h-screen bg-muted/40 p-8">
      <div className="mx-auto max-w-md rounded-3xl bg-background p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold">Threadly</h1>
            <p className="text-sm text-muted-foreground">Trang cá nhân</p>
          </div>
          <TopicMoreMenu />
        </div>
      </div>
    </main>
  );
}
