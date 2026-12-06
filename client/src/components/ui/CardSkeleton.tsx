interface CardSkeletonProps {
  count?: number;
}

export default function CardSkeleton({ count = 4 }: CardSkeletonProps) {
  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#D6D4CC] border border-[#D6D4CC]"
      aria-busy="true"
      aria-label="Loading catalog items"
    >
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="bg-white flex flex-col animate-pulse">
          <div className="h-8 px-4 border-b border-[#EAE8E0] flex items-center justify-between">
            <div className="h-2.5 w-14 bg-[#EAE8E0]" />
            <div className="h-2.5 w-10 bg-[#EAE8E0]" />
          </div>
          <div className="aspect-[4/5] w-full bg-[#EAE8E0]" />
          <div className="p-4 border-t border-[#EAE8E0] space-y-3">
            <div className="h-2.5 w-16 bg-[#EAE8E0]" />
            <div className="h-4 w-4/5 bg-[#EAE8E0]" />
            <div className="pt-3 border-t border-[#EAE8E0] flex items-center justify-between">
              <div className="h-4 w-16 bg-[#EAE8E0]" />
              <div className="h-7 w-16 bg-[#EAE8E0]" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
