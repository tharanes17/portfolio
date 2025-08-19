import { render } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import ScrollToTop from '../ScrollToTop';

// Mock window.scrollTo
const mockScrollTo = vi.fn();
Object.defineProperty(window, 'scrollTo', {
  value: mockScrollTo,
  writable: true,
});

const renderWithRouter = (component: React.ReactElement) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  );
};

describe('ScrollToTop Component', () => {
  beforeEach(() => {
    mockScrollTo.mockClear();
  });

  it('scrolls to top when component mounts', () => {
    renderWithRouter(<ScrollToTop />);
    expect(mockScrollTo).toHaveBeenCalledWith(0, 0);
  });

  it('renders nothing (null)', () => {
    const { container } = renderWithRouter(<ScrollToTop />);
    expect(container.firstChild).toBeNull();
  });

  it('calls scrollTo with correct parameters', () => {
    renderWithRouter(<ScrollToTop />);
    expect(mockScrollTo).toHaveBeenCalledWith(0, 0);
  });
}); 