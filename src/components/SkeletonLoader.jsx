function SkeletonLoader({ compact = false }) {
  return (
    <div className={`skeleton-box ${compact ? "mt-0" : "mt-4"}`}>
      <span />
      <span />
      <span />
    </div>
  );
}

export default SkeletonLoader;
