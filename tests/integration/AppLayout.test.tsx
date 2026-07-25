import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from '../../src/App';

describe('App Layout Integration (Embedded iframe Mode)', () => {
  beforeEach(() => {
    window.scrollTo = vi.fn();
  });

  it('does not render header, topbar, or footer element in embedded mode', () => {
    render(<App />);

    // Header and Topbar elements should not be present
    expect(screen.queryByRole('banner')).not.toBeInTheDocument();
    expect(screen.queryByTitle('AvailLogic AI Home')).not.toBeInTheDocument();
    expect(screen.queryByText('Invoice Scanner')).not.toBeInTheDocument();

    // Footer element and copyright should not be present
    expect(screen.queryByRole('contentinfo')).not.toBeInTheDocument();
    expect(screen.queryByText(/All rights reserved/i)).not.toBeInTheDocument();
  });

  it('renders the main workspace container and intro banner', () => {
    render(<App />);

    expect(screen.getByText(/Interactive X-Ray Document AI Demonstration/i)).toBeInTheDocument();
  });
});
