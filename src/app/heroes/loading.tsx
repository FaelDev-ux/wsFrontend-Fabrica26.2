import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";


const HERO_SKELETONS = Array.from(
  { length: 10 }, 
  (_, index) => index
);

export default function Loading() {
  return (
    <main className="min-h-screen px-4 py-12 sm:px-6 lg:px-8">
      <section className="mx-auto w-full max-w-7xl">
        <div className="mb-10 flex flex-col items-center gap-3">
          <Skeleton className="h-4 w-40"/>
          <Skeleton className="h-14 w-64"/>
        </div>

        <div className="mx-auto grid max-w-3xl gap-3 sm:grid-cols-[1fr_220px]">
          <Skeleton className="h-12 w-full rounded-full"/>
          <Skeleton className="h-12 w-full rounded-full"/>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <Skeleton className="h-4 w-32"/>
          <Skeleton className="h-4 w-24"/>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5">
          {HERO_SKELETONS.map((skeleton) => (
            <Card
              key={skeleton}
              className="gap-0 overflow-hidden border-white/10 bg-white/5 py-0"  
            >
              <Skeleton className="aspect-4/5 w-full rounded-none"/>
              <div className="flex min-h-20 flex-col items-center justify-center gap-2 bg-white/5 px-3 py-4">
                <Skeleton className="h-5 w-24"/>
                <Skeleton className="h-5 w-16 rounded"/>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </main>
  )
}