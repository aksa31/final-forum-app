/**
 * skenario testing
 *
 * - RegisterInput component
 *   - should handle username typing correctly
 *   - should handle email typing correctly
 *   - should handle password typing correctly
 *   - should call register function when register button is clicked
 */

import { afterEach, describe, expect, it, vi } from "vitest";
import RegisterInput from "./RegisterInput";
import userEvent from "@testing-library/user-event";
import { cleanup, render, screen } from "@testing-library/react";
import matchers from "@testing-library/jest-dom/matchers";

expect.extend(matchers);

describe('RegisterInput component', () => {
    afterEach(() => {
        cleanup();
    });
    it('should handle username typing correctly', async () => {
        // Arrange
        render(<RegisterInput onRegister={() => { }} />);
        const usernameInput = await screen.getByPlaceholderText('Username');

        // Action
        await userEvent.type(usernameInput, 'nametest');

        // Assert
        expect(usernameInput).toHaveValue('nametest');
    });

    it('should handle email typing correctly', async () => {
        // Arrange
        render(<RegisterInput onRegister={() => { }} />);
        const emaiInput = await screen.getByPlaceholderText('Email');

        // Action
        await userEvent.type(emaiInput, 'test123@gmail.com');

        // Assert
        expect(emaiInput).toHaveValue('test123@gmail.com');
    });

    it('should handle password typing correctly', async () => {
        // Arrange
        render(<RegisterInput onRegister={() => { }} />);
        const passwordInput = await screen.getByPlaceholderText('Password');

        // Action
        await userEvent.type(passwordInput, 'passwordtest');

        // Assert
        expect(passwordInput).toHaveValue('passwordtest');
    });

    it('should call register function when register button is clicked', async () => {
        // Arrange
        const mockRegister = vi.fn();
        render(<RegisterInput onRegister={mockRegister} />);
        const usernameInput = await screen.getByPlaceholderText('Username');
        await userEvent.type(usernameInput, 'nametest');
        const emaiInput = await screen.getByPlaceholderText('Email');
        await userEvent.type(emaiInput, 'test@gmail.com');
        const passwordInput = await screen.getByPlaceholderText('Password');
        await userEvent.type(passwordInput, 'passwordtest');
        const registerButton = await screen.getByRole('button', { name: 'Register' });

        // Action
        await userEvent.click(registerButton);

        // Assert
        expect(mockRegister).toHaveBeenCalledWith({
            name: 'nametest',
            email: 'test@gmail.com',
            password: 'passwordtest',
        });
    });


})