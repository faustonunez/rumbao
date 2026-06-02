import { Skeleton } from '@/components/ui/skeleton'

export default function EventSkeleton() {
  return (
    <div className="bg-zinc-900/70 border border-zinc-800/80 rounded-xl overflow-hidden">
      {/* Image skeleton */}
      <Skeleton className="w-full aspect-video rounded-none" />

      {/* Content skeleton */}
      <div className="p-4 space-y-3">
        {/* Title */}
        <Skeleton className="h-5 w-4/5" />
        <Skeleton className="h-5 w-3/5" />

        {/* Meta rows */}
        <div className="space-y-2 pt-1">
          <Skeleton className="h-3.5 w-2/3" />
          <Skeleton className="h-3.5 w-1/2" />
        </div>

        {/* Description */}
        <div className="space-y-1.5">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-4/5" />
        </div>

        {/* Button */}
        <Skeleton className="h-10 w-full rounded-lg mt-1" />
      </div>
    </div>
  )
}
