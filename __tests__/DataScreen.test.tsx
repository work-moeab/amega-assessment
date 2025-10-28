import DataScreen from '@/app/(tabs)/data';
import { IPData, SliderImage } from '@/types';
import { render, screen } from '@testing-library/react-native';
import React from 'react';

// Mock the useAppContext hook
jest.mock('@/context/AppContext', () => ({
    useAppContext: jest.fn(),
}));

import { useAppContext } from '@/context/AppContext';
const mockUseAppContext = useAppContext as jest.MockedFunction<typeof useAppContext>;

const mockIPData: IPData = {
    ip: '8.8.8.8',
    success: true,
    country: 'United States',
    country_code: 'US',
    city: 'Mountain View',
    postal: '94043',
    timezone: {
        utc: '-08:00',
    },
    connection: {
        isp: 'Google LLC',
    },
};

const mockSelectedImage: SliderImage = {
    id: '1',
    uri: 'https://example.com/image.jpg',
    title: 'Test Image',
};

describe('DataScreen', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should render empty state when no data is available', () => {
        mockUseAppContext.mockReturnValue({
            ipData: null,
            setIpData: jest.fn(),
            selectedImage: null,
            setSelectedImage: jest.fn(),
        });

        render(<DataScreen />);

        expect(screen.getByText('No data available')).toBeTruthy();
        expect(
            screen.getByText('Please lookup an IP address and select an image from the Dashboard tab')
        ).toBeTruthy();
    });

    it('should render Profile title when data is available', () => {
        mockUseAppContext.mockReturnValue({
            ipData: mockIPData,
            setIpData: jest.fn(),
            selectedImage: mockSelectedImage,
            setSelectedImage: jest.fn(),
        });

        render(<DataScreen />);

        expect(screen.getByText('Profile')).toBeTruthy();
    });

    it('should render selected image when available', () => {
        mockUseAppContext.mockReturnValue({
            ipData: null,
            setIpData: jest.fn(),
            selectedImage: mockSelectedImage,
            setSelectedImage: jest.fn(),
        });

        render(<DataScreen />);

        const image = screen.getByTestId('selected-image');
        expect(image).toBeTruthy();
        expect(image.props.source.uri).toBe('https://example.com/image.jpg');
    });

    it('should render IP info cards when IP data is available', () => {
        mockUseAppContext.mockReturnValue({
            ipData: mockIPData,
            setIpData: jest.fn(),
            selectedImage: null,
            setSelectedImage: jest.fn(),
        });

        render(<DataScreen />);

        expect(screen.getByText('IP Address')).toBeTruthy();
        expect(screen.getByText('Location')).toBeTruthy();
        expect(screen.getByText('Timezone')).toBeTruthy();
        expect(screen.getByText('ISP')).toBeTruthy();
        expect(screen.getByText('8.8.8.8')).toBeTruthy();
    });

    it('should render both image and IP data when both are available', () => {
        mockUseAppContext.mockReturnValue({
            ipData: mockIPData,
            setIpData: jest.fn(),
            selectedImage: mockSelectedImage,
            setSelectedImage: jest.fn(),
        });

        render(<DataScreen />);

        expect(screen.getByText('Profile')).toBeTruthy();
        expect(screen.getByTestId('selected-image')).toBeTruthy();
        expect(screen.getByText('8.8.8.8')).toBeTruthy();
    });

    it('should handle missing IP data gracefully', () => {
        mockUseAppContext.mockReturnValue({
            ipData: null,
            setIpData: jest.fn(),
            selectedImage: mockSelectedImage,
            setSelectedImage: jest.fn(),
        });

        render(<DataScreen />);

        expect(screen.getByText('Profile')).toBeTruthy();
        expect(screen.getByTestId('selected-image')).toBeTruthy();
        expect(screen.queryByText('IP Address')).toBeNull();
    });

    it('should handle missing selected image gracefully', () => {
        mockUseAppContext.mockReturnValue({
            ipData: mockIPData,
            setIpData: jest.fn(),
            selectedImage: null,
            setSelectedImage: jest.fn(),
        });

        render(<DataScreen />);

        expect(screen.getByText('Profile')).toBeTruthy();
        expect(screen.getByText('8.8.8.8')).toBeTruthy();
        expect(screen.queryByTestId('selected-image')).toBeNull();
    });

});



