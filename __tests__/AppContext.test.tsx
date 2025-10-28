import { AppProvider, useAppContext } from '@/context/AppContext';
import { IPData, SliderImage } from '@/types';
import { act, renderHook } from '@testing-library/react-native';

describe('AppContext', () => {
    it('should provide initial context values', () => {
        const { result } = renderHook(() => useAppContext(), {
            wrapper: AppProvider,
        });

        expect(result.current.ipData).toBeNull();
        expect(result.current.selectedImage).toBeNull();
        expect(typeof result.current.setIpData).toBe('function');
        expect(typeof result.current.setSelectedImage).toBe('function');
    });

    it('should update ipData correctly', () => {
        const { result } = renderHook(() => useAppContext(), {
            wrapper: AppProvider,
        });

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

        act(() => {
            result.current.setIpData(mockIPData);
        });

        expect(result.current.ipData).toEqual(mockIPData);
    });

    it('should update selectedImage correctly', () => {
        const { result } = renderHook(() => useAppContext(), {
            wrapper: AppProvider,
        });

        const mockImage: SliderImage = {
            id: '1',
            uri: 'https://example.com/image.jpg',
            title: 'Test Image',
        };

        act(() => {
            result.current.setSelectedImage(mockImage);
        });

        expect(result.current.selectedImage).toEqual(mockImage);
    });

    it('should clear ipData when set to null', () => {
        const { result } = renderHook(() => useAppContext(), {
            wrapper: AppProvider,
        });

        const mockIPData: IPData = {
            ip: '8.8.8.8',
            success: true,
            country: 'United States',
        };

        // Set data first
        act(() => {
            result.current.setIpData(mockIPData);
        });
        expect(result.current.ipData).toEqual(mockIPData);

        // Clear data
        act(() => {
            result.current.setIpData(null);
        });
        expect(result.current.ipData).toBeNull();
    });

    it('should clear selectedImage when set to null', () => {
        const { result } = renderHook(() => useAppContext(), {
            wrapper: AppProvider,
        });

        const mockImage: SliderImage = {
            id: '1',
            uri: 'https://example.com/image.jpg',
            title: 'Test Image',
        };

        // Set image first
        act(() => {
            result.current.setSelectedImage(mockImage);
        });
        expect(result.current.selectedImage).toEqual(mockImage);

        // Clear image
        act(() => {
            result.current.setSelectedImage(null);
        });
        expect(result.current.selectedImage).toBeNull();
    });


    it('should throw error when used outside provider', () => {
        // Suppress console.error for this test
        const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => { });

        expect(() => {
            renderHook(() => useAppContext());
        }).toThrow('useAppContext must be used within an AppProvider');

        consoleSpy.mockRestore();
    });

});



