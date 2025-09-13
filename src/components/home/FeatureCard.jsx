export default function FeatureCard({ icon, title, text }) {
  return (
    <div className="relative rounded-xl border border-gray-700 shadow-lg p-6 
                    bg-[#0E1A60]/80 backdrop-blur-sm hover:scale-105 transition-transform">
      {/* Icon top-left */}
      <div className="mb-4">{icon}</div>

      {/* Title */}
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>

      {/* Paragraph */}
      <p className="text-sm text-gray-300">{text}</p>

      {/* Subtle grid background */}
      <svg
        className="absolute inset-0 w-full h-full opacity-10 pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern
            id="grid"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <rect width="40" height="40" fill="white" opacity="0.02" />
            <path
              d="M40 0H0V40"
              fill="none"
              stroke="white"
              strokeWidth="0.5"
              opacity="0.1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
    </div>
  );
}