interface SkeletonGridProps {
  count?: number;
}

export default function SkeletonGrid({ count = 10 }: SkeletonGridProps) {
  const cards = Array.from({ length: count });

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 md:gap-8">
      {cards.map((_, index) => (
        <div key={index} className="flex flex-col gap-3">
          <div className="aspect-[2/3] w-full rounded-2xl bg-white/5 border border-white/5 animate-pulse relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-[shimmer_1.5s_infinite]" />
          </div>
          <div className="h-4 bg-white/5 border border-white/5 rounded-md w-3/4 animate-pulse" />
          <div className="h-3 bg-white/5 border border-white/5 rounded-md w-1/2 animate-pulse" />
        </div>
      ))}
    </div>
  );
}
