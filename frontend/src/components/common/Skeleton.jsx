const Skeleton = ({ className = '' }) => {
  return (
    <div className={`skeleton rounded-lg ${className}`}></div>
  );
};

export const JobCardSkeleton = () => {
  return (
    <div className="glass-card p-6">
      <div className="flex items-start gap-4">
        <Skeleton className="w-14 h-14 rounded-xl" />
        <div className="flex-1">
          <Skeleton className="h-5 w-2/3 mb-2" />
          <Skeleton className="h-4 w-1/2 mb-4" />
          <div className="flex gap-2">
            <Skeleton className="h-6 w-20 rounded-full" />
            <Skeleton className="h-6 w-20 rounded-full" />
          </div>
        </div>
      </div>
      <div className="mt-4 pt-4 border-t border-white/10">
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-3/4" />
      </div>
    </div>
  );
};

export const JobDetailSkeleton = () => {
  return (
    <div className="glass-card p-8">
      <Skeleton className="h-8 w-2/3 mb-4" />
      <Skeleton className="h-5 w-1/3 mb-6" />
      <Skeleton className="h-4 w-full mb-2" />
      <Skeleton className="h-4 w-full mb-2" />
      <Skeleton className="h-4 w-full mb-2" />
      <Skeleton className="h-4 w-2/3" />
    </div>
  );
};

export default Skeleton;
