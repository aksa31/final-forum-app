/**
 * skenario testing
 *
 * - ThreadInput component
 *   - should handle title typing correctly
 *   - should handle category typing correctly
 *   - should handle body typing correctly
 *   - should call onCreate function when Post button is clicked
 */

import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import matchers from '@testing-library/jest-dom/matchers';
import ThreadInput from './ThreadInput';

expect.extend(matchers);

describe('ThreadInput component', () => {
  afterEach(() => {
    cleanup();
  });

  it('should handle title typing correctly', async () => {
    render(<ThreadInput onCreate={() => {}} />);
    const titleInput = screen.getByPlaceholderText('Title');

    await userEvent.type(titleInput, 'Judul Thread');

    expect(titleInput).toHaveValue('Judul Thread');
  });

  it('should handle category typing correctly', async () => {
    render(<ThreadInput onCreate={() => {}} />);
    const categoryInput = screen.getByPlaceholderText('Category');

    await userEvent.type(categoryInput, 'react');

    expect(categoryInput).toHaveValue('react');
  });

  it('should handle body typing correctly', async () => {
    render(<ThreadInput onCreate={() => {}} />);
    const bodyInput = screen.getByPlaceholderText('What are you thinking?');

    await userEvent.type(bodyInput, 'Isi thread baru');

    expect(bodyInput).toHaveValue('Isi thread baru');
  });

  it('should call onCreate function when Post button is clicked', async () => {
    const mockCreate = vi.fn();
    render(<ThreadInput onCreate={mockCreate} />);
    await userEvent.type(screen.getByPlaceholderText('Title'), 'Judul Thread');
    await userEvent.type(screen.getByPlaceholderText('Category'), 'react');
    await userEvent.type(screen.getByPlaceholderText('What are you thinking?'), 'Isi thread');

    await userEvent.click(screen.getByRole('button', { name: 'Post' }));

    expect(mockCreate).toHaveBeenCalledWith({
      title: 'Judul Thread',
      category: 'react',
      body: 'Isi thread',
    });
  });
});
