import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const ABILITY_SKELETONS = [1, 2, 3, 4];

export default function HeroDetailsLoading() {
  return (

    <main className="min-h-screen px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <Skeleton className="h-9 w-40 rounded-full"/>
        <Card className="gap-0 overflow-hidden border-white/10 bg-card/80 py-0">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
            <Skeleton className="h-95 w-full rounded-none sm:h-120 lg:h-150"/>
            <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-3">
                  <Skeleton className="h-3 w-32" />
                  <Skeleton className="h-12 w-52" />
                </div>
                <Skeleton className="h-7 w-20 rounded-full" />
              </div>

              <div className="mt-8 space-y-3">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <Skeleton className="h-20 w-full rounded-xl" />
                <Skeleton className="h-20 w-full rounded-xl" />
                <Skeleton className="h-20 w-full rounded-xl sm:col-span-2" />
              </div>
            </div>
          </div>
        </Card>
        <section className="space-y-6">
          <div className="space-y-3">
            <Skeleton className="h-3 w-40" />
            <Skeleton className="h-9 w-52" />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {ABILITY_SKELETONS.map((skeleton) => (
              <Card
                key={skeleton}
                className="gap-0 overflow-hidden border-white/10 bg-white/5 py-0"
              >
                <Skeleton className="aspect-video w-full rounded-none"/>

                <div className="flex items-center gap-4 p-5">
                  <Skeleton className="size-16 shrink-0 rounded-xl"/>
                  <Skeleton className="h-6 w-32"/>
                </div>
                <div className="space-y-2 px-5 pb-5">
                  <Skeleton className="h-4 w-full"/>
                  <Skeleton className="h-4 w-4/5"/>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}