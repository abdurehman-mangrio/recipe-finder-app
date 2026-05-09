// src/components/RecipeSkeleton.jsx
const SkeletonCard = () => (
  <div className="animate-pulse bg-white border rounded-2xl overflow-hidden shadow p-4">
    <div className="h-48 bg-gray-200 mb-4 rounded"></div>
    <div className="h-4 bg-gray-200 mb-2 w-3/4"></div>
    <div className="h-4 bg-gray-200 w-1/2"></div>
  </div>
);

const SkeletonLoader = () => {
  return (
    <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 p-4 max-w-6xl mx-auto">
      {Array.from({ length: 12 }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
};

export default SkeletonLoader;
