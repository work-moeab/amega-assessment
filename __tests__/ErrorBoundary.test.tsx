import { ErrorBoundary } from '@/components/ErrorBoundary';
import { fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import { Text } from 'react-native';

// Component that throws an error
const ThrowError = ({ shouldThrow }: { shouldThrow: boolean }) => {
    if (shouldThrow) {
        throw new Error('Test error');
    }
    return <Text>No error</Text>;
};

// Custom fallback component
const CustomFallback = () => <Text>Custom error message</Text>;

describe('ErrorBoundary', () => {
    beforeEach(() => {
        // Suppress console.error for these tests
        jest.spyOn(console, 'error').mockImplementation(() => { });
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    it('should render children when there is no error', () => {
        render(
            <ErrorBoundary>
                <ThrowError shouldThrow={false} />
            </ErrorBoundary>
        );

        expect(screen.getByText('No error')).toBeTruthy();
    });

    it('should render default error UI when there is an error', () => {
        render(
            <ErrorBoundary>
                <ThrowError shouldThrow={true} />
            </ErrorBoundary>
        );

        expect(screen.getByText('Something went wrong')).toBeTruthy();
        expect(screen.getByText('Test error')).toBeTruthy();
        expect(screen.getByText('Try Again')).toBeTruthy();
    });

    it('should render custom fallback when provided', () => {
        render(
            <ErrorBoundary fallback={<CustomFallback />}>
                <ThrowError shouldThrow={true} />
            </ErrorBoundary>
        );

        expect(screen.getByText('Custom error message')).toBeTruthy();
        expect(screen.queryByText('Something went wrong')).toBeNull();
    });

    it('should call onError callback when error occurs', () => {
        const onErrorMock = jest.fn();

        render(
            <ErrorBoundary onError={onErrorMock}>
                <ThrowError shouldThrow={true} />
            </ErrorBoundary>
        );

        expect(onErrorMock).toHaveBeenCalledWith(
            expect.any(Error),
            expect.objectContaining({
                componentStack: expect.any(String),
            })
        );
    });

    it('should handle retry functionality', () => {
        render(
            <ErrorBoundary>
                <ThrowError shouldThrow={true} />
            </ErrorBoundary>
        );

        expect(screen.getByText('Something went wrong')).toBeTruthy();
        expect(screen.getByText('Try Again')).toBeTruthy();

        // Click retry button
        fireEvent.press(screen.getByText('Try Again'));

        // The retry button should be present and clickable
        expect(screen.getByText('Try Again')).toBeTruthy();
    });

    it('should handle error without message', () => {
        const ThrowErrorWithoutMessage = () => {
            throw new Error();
        };

        render(
            <ErrorBoundary>
                <ThrowErrorWithoutMessage />
            </ErrorBoundary>
        );

        expect(screen.getByText('Something went wrong')).toBeTruthy();
        expect(screen.getByText('An unexpected error occurred')).toBeTruthy();
    });

});
