import React from "react";
import { PlayerModalHasError } from "./PlayerModalHasError";

interface PlayerErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class PlayerModalErrorBoundary extends React.Component<
  React.PropsWithChildren,
  PlayerErrorBoundaryState
> {
  public state = {
    hasError: false,
    errorMessage: "Unknown Error Occurred",
  };

  static getDerivedStateFromError(error: unknown): PlayerErrorBoundaryState {
    return { hasError: true, errorMessage: error instanceof Error ? error.message : String(error) };
  }

  render() {
    if (this.state.hasError) {
      return <PlayerModalHasError msg={this.state.errorMessage} />;
    }

    return this.props.children;
  }
}
