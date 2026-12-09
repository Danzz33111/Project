interface LoadingScreenProps {
  message?: string
}

export function LoadingScreen({ message = 'Preparing your little universe…' }: LoadingScreenProps) {
  return (
    <div
      className="fixed inset-0 z-[var(--z-max)] flex flex-col items-center justify-center"
      style={{ backgroundColor: 'var(--color-bg-midnight)' }}
      role="status"
      aria-live="polite"
      aria-label="Loading"
    >
      {/* Subtle ambient glow */}
      <div
        className="pointer-events-none absolute inset-0 animate-ambient-glow"
        style={{
          background:
            'radial-gradient(ellipse 60% 40% at 50% 40%, rgba(201, 135, 152, 0.12) 0%, transparent 70%)',
        }}
      />

      <div className="relative flex flex-col items-center gap-6 px-6 text-center">
        {/* Soft pulse orb */}
        <div
          className="h-12 w-12 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(201, 135, 152, 0.45) 0%, rgba(201, 135, 152, 0.08) 70%)',
            boxShadow: 'var(--shadow-glow-rose)',
            animation: 'soft-pulse 2.4s ease-in-out infinite',
          }}
        />

        <p
          className="text-body-sm max-w-xs"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          {message}
        </p>
      </div>
    </div>
  )
}

export default LoadingScreen
