import { COMMON_STYLES } from '@/constants/styles';
import { IPData } from '@/types';
import React from 'react';
import { ScrollView, Text, View } from 'react-native';

interface IPInfoCardsProps {
    ipData: IPData;
}

export const IPInfoCards: React.FC<IPInfoCardsProps> = ({ ipData }) => {
    return (
        <View style={COMMON_STYLES.infoSection}>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={COMMON_STYLES.infoCardsContainer}
            >
                <View style={COMMON_STYLES.infoCard}>
                    <Text style={COMMON_STYLES.infoLabel}>IP Address</Text>
                    <Text style={COMMON_STYLES.infoValue}>{ipData.ip}</Text>
                </View>

                <View style={COMMON_STYLES.infoCard}>
                    <Text style={COMMON_STYLES.infoLabel}>Location</Text>
                    <Text style={COMMON_STYLES.infoValue}>
                        {ipData.city || 'Unknown'}, {ipData.country_code || 'XX'}, {ipData.postal || ''}
                    </Text>
                </View>

                <View style={COMMON_STYLES.infoCard}>
                    <Text style={COMMON_STYLES.infoLabel}>Timezone</Text>
                    <Text style={COMMON_STYLES.infoValue}>{ipData.timezone?.utc || 'Unknown'}</Text>
                </View>

                <View style={COMMON_STYLES.infoCard}>
                    <Text style={COMMON_STYLES.infoLabel}>ISP</Text>
                    <Text style={COMMON_STYLES.infoValue}>{ipData.connection?.isp || 'Unknown'}</Text>
                </View>
            </ScrollView>
        </View>
    );
};
