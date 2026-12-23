/**
 * skenario testing
 *
 * - CommentInput component
 *   - should handle comment typing correctly
 *   - should call onCreateComment and clear input when Send button is clicked
 *   - should not call onCreateComment when comment is empty or whitespace
 */

import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import matchers from '@testing-library/jest-dom/matchers';
import CommentInput from './CommentInput';

expect.extend(matchers);

describe('CommentInput component', () => {
  afterEach(() => {
    cleanup();
  });

  it('should handle comment typing correctly', async () => {
    // Arrange
    render(<CommentInput onCreateComment={() => {}} />);
    const commentInput = screen.getByPlaceholderText('Write your comment...');

    // Action
    await userEvent.type(commentInput, 'Ini komentar baru');

    // Assert
    expect(commentInput).toHaveValue('Ini komentar baru');
  });

  it('should call onCreateComment and clear input when Send button is clicked', async () => {
    // Arrange
    const mockCreateComment = vi.fn();
    render(<CommentInput onCreateComment={mockCreateComment} />);
    const commentInput = screen.getByPlaceholderText('Write your comment...');
    await userEvent.type(commentInput, 'Komentar bagus!');
    const sendButton = screen.getByRole('button', { name: 'Send' });

    // Action
    await userEvent.click(sendButton);

    // Assert
    expect(mockCreateComment).toHaveBeenCalledWith('Komentar bagus!');
    expect(commentInput).toHaveValue('');
  });

  it('should not call onCreateComment when comment is empty or whitespace', async () => {
    // Arrange
    const mockCreateComment = vi.fn();
    render(<CommentInput onCreateComment={mockCreateComment} />);
    const commentInput = screen.getByPlaceholderText('Write your comment...');
    await userEvent.type(commentInput, '   ');
    const sendButton = screen.getByRole('button', { name: 'Send' });

    // Action
    await userEvent.click(sendButton);

    // Assert
    expect(mockCreateComment).not.toHaveBeenCalled();
  });
});
