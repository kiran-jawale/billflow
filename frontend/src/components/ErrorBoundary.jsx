import React from "react"

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)

    this.state = {
      hasError: false,
      error: null
    }
  }

  static getDerivedStateFromError(
    error
  ) {
    return {
      hasError: true,
      error
    }
  }

  componentDidCatch(
    error,
    errorInfo
  ) {
    console.error(
      "Frontend Crash:",
      error,
      errorInfo
    )
  }

  render() {
    if (
      this.state.hasError
    ) {
      return (
        <div
          className="
            min-h-screen
            flex
            items-center
            justify-center
            bg-zinc-100
            dark:bg-zinc-950
            p-6
          "
        >
          <div
            className="
              max-w-md
              w-full
              rounded-3xl
              bg-white
              dark:bg-zinc-900
              p-8
              shadow-2xl
              text-center
            "
          >
            <div className="text-6xl mb-5">
              🚧
            </div>

            <h1
              className="
                text-3xl
                font-black
                mb-3
                dark:text-white
              "
            >
              System Interrupted
            </h1>

            <p
              className="
                text-sm
                text-zinc-500
                mb-6
              "
            >
              A frontend error occurred.
            </p>

            <button
              onClick={() =>
                window.location.reload()
              }
              className="
                w-full
                py-3
                rounded-xl
                bg-black
                text-white
                font-bold
              "
            >
              Reload Application
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary