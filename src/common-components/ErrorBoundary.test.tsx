import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { ErrorBoundary } from './ErrorBoundary';

function Bomb(): never {
  throw new Error('boom');
}

describe('ErrorBoundary', () => {
  it('renders children when there is no error', () => {
    render(
      <ErrorBoundary>
        <div>safe content</div>
      </ErrorBoundary>,
    );

    expect(screen.queryByText('safe content')).not.toBeNull();
  });

  it('renders a fallback UI when a child throws', () => {
    const consoleError = console.error;
    console.error = () => {};

    render(
      <ErrorBoundary>
        <Bomb />
      </ErrorBoundary>,
    );

    expect(screen.queryByText('Something went wrong')).not.toBeNull();

    console.error = consoleError;
  });
});
