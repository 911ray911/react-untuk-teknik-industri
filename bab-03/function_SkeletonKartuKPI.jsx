function SkeletonKartuKPI() {
  return (
    <div className="kartu-kpi skeleton">
      <div className="skeleton-line short" />
      <div className="skeleton-line tall" />
      <div className="skeleton-line medium" />
    </div>
  );
}

function SkeletonGrafik() {
  return (
    <div className="panel skeleton">
      <div className="skeleton-line short" />
      <div className="skeleton-chart">
        {/* Area abu-abu berbentuk grafik */}
      </div>
    </div>
  );
}

// CSS animasi skeleton:
.skeleton-line {
  background: linear-gradient(90deg,
    #e5e7eb 25%, #f3f4f6 50%, #e5e7eb 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: 4px;
}

@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
