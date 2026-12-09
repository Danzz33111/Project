import { Component, type ErrorInfo, type ReactNode } from 'react'

interface Props {
  children: ReactNode
  fallback?: ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('[ErrorBoundary]', error, errorInfo)
  }

  handleRetry = (): void => {
    this.setState({ hasError: false, error: null })
  }

  render(): ReactNode {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback
      }

      return (
        <div
          className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center"
          style={{ backgroundColor: 'var(--color-bg-midnight)' }}
        >
          <h1
            className="text-heading-3"
            style={{ color: 'var(--color-text-primary)' }}
          >
            Something went quiet
          </h1>
          <p
            className="text-body max-w-md"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            A small star fell out of place. You can try again — the universe is still here.
          </p>
          <button
            type="button"
            onClick={this.handleRetry}
            className="rounded-full px-6 py-3 text-sm font-medium transition-opacity hover:opacity-90"
            style={{
              backgroundColor: 'var(--color-accent-dusty-rose)',
              color: 'var(--color-text-inverse)',
            }}
          >
            Try again
          </button>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
