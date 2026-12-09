/**
 * Subtle ambient lighting foundation.
 * Soft rose glow + very light particle-like orbs.
 * Kept extremely light for performance.
 */

export function AmbientBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      {/* Base midnight */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: 'var(--color-bg-midnight)' }}
      />

      {/* Soft top rose ambient */}
      <div
        className="absolute inset-0 animate-ambient-glow"
        style={{
          background:
            'radial-gradient(ellipse 90% 55% at 50% -10%, rgba(201, 135, 152, 0.14) 0%, transparent 60%)',
        }}
      />

      {/* Secondary lavender haze (right) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 50% 40% at 85% 25%, rgba(180, 160, 200, 0.07) 0%, transparent 65%)',
        }}
      />

      {/* Soft bottom depth */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% 110%, rgba(112, 45, 70, 0.12) 0%, transparent 55%)',
        }}
      />

      {/* Very subtle floating orbs (decorative only) */}
      <div
        className="absolute left-[12%] top-[28%] h-32 w-32 rounded-full opacity-40 animate-float-slow"
        style={{
          background:
            'radial-gradient(circle, rgba(201, 135, 152, 0.18) 0%, transparent 70%)',
          filter: 'blur(20px)',
        }}
      />
      <div
        className="absolute right-[18%] top-[55%] h-24 w-24 rounded-full opacity-30 animate-float-slow"
        style={{
          background:
            'radial-gradient(circle, rgba(232, 185, 196, 0.15) 0%, transparent 70%)',
          filter: 'blur(16px)',
          animationDelay: '2s',
        }}
      />
    </div>
  )
}

export default AmbientBackground
