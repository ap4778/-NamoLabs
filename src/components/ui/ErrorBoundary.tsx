import { Component, type ReactNode } from 'react'

interface Props {
  children: ReactNode
  fallback?: ReactNode
}

interface State {
  hasError: boolean
}

/**
 * ErrorBoundary — catches render errors in child components and shows
 * a fallback instead of crashing the entire React tree.
 *
 * Use around WebGL / canvas components that may fail on certain devices
 * (e.g. iOS WebGL context limits, reduced-motion environments).
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? null
    }
    return this.props.children
  }
}
