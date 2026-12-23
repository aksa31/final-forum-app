/**
 * skenario testing
 *
 * - LoginInput component
 *   - should handle email typing correctly
 *   - should handle password typing correctly
 *   - should call login function when login button is clicked
 */

import { afterEach, describe, expect, it, vi } from "vitest";
import LoginInput from "./LoginInput";
import userEvent from "@testing-library/user-event";
import { cleanup, render, screen } from "@testing-library/react";
import matchers from "@testing-library/jest-dom/matchers";

expect.extend(matchers);

describe('LoginInput component', () => {
    afterEach(() => {
        cleanup();
    });
    it('should handle email typing correctly', async () => {
        // Arrange
        render(<LoginInput onLogin={() => { }} />);
        const emaiInput = await screen.getByPlaceholderText('email');

        // Action
        await userEvent.type(emaiInput, 'test123@gmail.com');

        // Assert
        expect(emaiInput).toHaveValue('test123@gmail.com');
    });

    it('should handle password typing correctly', async () => {
        // Arrange
        render(<LoginInput onLogin={() => { }} />);
        const passwordInput = await screen.getByPlaceholderText('Password');

        // Action
        await userEvent.type(passwordInput, 'passwordtest');

        // Assert
        expect(passwordInput).toHaveValue('passwordtest');
    });

    it('should call login function when login button is clicked', async () => {
        // Arrange
        const mockLogin = vi.fn();
        render(<LoginInput onLogin={mockLogin} />);
        const emaiInput = await screen.getByPlaceholderText('email');
        await userEvent.type(emaiInput, 'test@gmail.com');
        const passwordInput = await screen.getByPlaceholderText('Password');
        await userEvent.type(passwordInput, 'passwordtest');
        const loginButton = await screen.getByRole('button', { name: 'Login' });

        // Action
        await userEvent.click(loginButton);

        // Assert
        expect(mockLogin).toHaveBeenCalledWith({
            email: 'test@gmail.com',
            password: 'passwordtest',
        });
    });

     
})