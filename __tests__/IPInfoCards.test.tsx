import { IPInfoCards } from '@/components/IPInfoCards';
import { IPData } from '@/types';
import { render, screen } from '@testing-library/react-native';
import React from 'react';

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

describe('IPInfoCards', () => {
    it('should render all IP information cards', () => {
        render(<IPInfoCards ipData={mockIPData} />);

        expect(screen.getByText('IP Address')).toBeTruthy();
        expect(screen.getByText('Location')).toBeTruthy();
        expect(screen.getByText('Timezone')).toBeTruthy();
        expect(screen.getByText('ISP')).toBeTruthy();
    });

    it('should display correct IP address', () => {
        render(<IPInfoCards ipData={mockIPData} />);

        expect(screen.getByText('8.8.8.8')).toBeTruthy();
    });

    it('should display correct location information', () => {
        render(<IPInfoCards ipData={mockIPData} />);

        expect(screen.getByText('Mountain View, US, 94043')).toBeTruthy();
    });

    it('should display correct timezone', () => {
        render(<IPInfoCards ipData={mockIPData} />);

        expect(screen.getByText('-08:00')).toBeTruthy();
    });

    it('should display correct ISP', () => {
        render(<IPInfoCards ipData={mockIPData} />);

        expect(screen.getByText('Google LLC')).toBeTruthy();
    });

    it('should handle missing optional fields', () => {
        const incompleteIPData: IPData = {
            ip: '1.1.1.1',
            success: true,
        };

        render(<IPInfoCards ipData={incompleteIPData} />);

        expect(screen.getByText('1.1.1.1')).toBeTruthy();
        expect(screen.getByText('Unknown, XX, ')).toBeTruthy();
        expect(screen.getAllByText('Unknown')).toHaveLength(2);
    });

    it('should handle null values gracefully', () => {
        const ipDataWithNulls: IPData = {
            ip: '192.168.1.1',
            success: true,
            city: null,
            country_code: null,
            postal: null,
            timezone: null,
            connection: null,
        };

        render(<IPInfoCards ipData={ipDataWithNulls} />);

        expect(screen.getByText('192.168.1.1')).toBeTruthy();
        expect(screen.getByText('Unknown, XX, ')).toBeTruthy();
        expect(screen.getAllByText('Unknown')).toHaveLength(2);
    });


    it('should handle different IP data formats', () => {
        const differentFormatIPData: IPData = {
            ip: '2001:db8::1',
            success: true,
            country: 'Australia',
            country_code: 'AU',
            city: 'Sydney',
            postal: '2000',
            timezone: {
                utc: '+10:00',
            },
            connection: {
                isp: 'Telstra',
            },
        };

        render(<IPInfoCards ipData={differentFormatIPData} />);

        expect(screen.getByText('2001:db8::1')).toBeTruthy();
        expect(screen.getByText('Sydney, AU, 2000')).toBeTruthy();
        expect(screen.getByText('+10:00')).toBeTruthy();
        expect(screen.getByText('Telstra')).toBeTruthy();
    });
});
