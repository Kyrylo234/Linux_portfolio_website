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

  try {
    render(<App />);
    const download = screen.getByRole('link', { name: 'Download my CV' });
    expect(download).toHaveAttribute('download');
    expect(screen.getByTestId('cv-preview')).toHaveTextContent(download.getAttribute('href'));
  } finally {
    window.history.replaceState({}, '', '/');
    vi.unstubAllGlobals();
  }
});
