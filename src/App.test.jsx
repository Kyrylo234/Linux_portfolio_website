// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import App from './App';

vi.mock('./components/shared/PDFViewer.jsx', () => ({
  default: ({ file }) => <div data-testid="cv-preview">{file}</div>,
}));

test('serves the same CV file to the phone preview and download link', () => {
  vi.stubGlobal('innerWidth', 390);
  window.history.replaceState({}, '', '/cv');
  const descriptionMeta = document.createElement('meta');
  descriptionMeta.name = 'description';
  document.head.appendChild(descriptionMeta);

  try {
    render(<App />);
    const download = screen.getByRole('link', { name: 'Download my CV' });
    expect(download).toHaveAttribute('download');
    expect(screen.getByTestId('cv-preview')).toHaveTextContent(download.getAttribute('href'));
    expect(document.title).toBe('CV | Kyrylo Postupalenko');
    expect(document.querySelector('meta[name="description"]')).toHaveAttribute(
      'content',
      'View the CV of Kyrylo Postupalenko, software and iOS engineer.'
    );
  } finally {
    descriptionMeta.remove();
    window.history.replaceState({}, '', '/');
    vi.unstubAllGlobals();
  }
});

test('shows the portfolio summary and metadata on the About Me page', () => {
  vi.stubGlobal('innerWidth', 390);
  window.history.replaceState({}, '', '/aboutme');
  const descriptionMeta = document.createElement('meta');
  descriptionMeta.name = 'description';
  document.head.appendChild(descriptionMeta);

  try {
    render(<App />);
    expect(screen.getByRole('heading', { name: 'Kyrylo Postupalenko', level: 1 })).toBeInTheDocument();
    expect(screen.getByText(/Tempo, AI agents, and hackathon builds/)).toBeInTheDocument();
    expect(document.title).toBe('About Me | Kyrylo Postupalenko');
    expect(document.querySelector('meta[name="description"]')).toHaveAttribute(
      'content',
      'Learn about Kyrylo Postupalenko, his engineering work, and the products he builds.'
    );
  } finally {
    descriptionMeta.remove();
    window.history.replaceState({}, '', '/');
    vi.unstubAllGlobals();
  }
});
