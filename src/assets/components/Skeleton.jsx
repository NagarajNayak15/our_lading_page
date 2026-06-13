const Skeleton = ({ height = "300px" }) => {
  return (
    <div
      className="w-full rounded-3xl overflow-hidden relative bg-gray-200"
      style={{ height }}
    >
      {/* Shimmer Animation */}
      <div className="absolute inset-0 skeleton-shimmer" />
    </div>
  );
};

export default Skeleton;