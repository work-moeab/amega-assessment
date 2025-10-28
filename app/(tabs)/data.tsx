import { IPInfoCards } from '@/components/IPInfoCards';
import { COLORS, FONT_SIZES, SPACING } from '@/constants/styles';
import { useAppContext } from '@/context/AppContext';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function DataScreen() {
    const { ipData, selectedImage } = useAppContext();

    if (!ipData && !selectedImage) {
        return (
            <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>No data available</Text>
                <Text style={styles.emptySubtext}>
                    Please lookup an IP address and select an image from the Dashboard tab
                </Text>
            </View>
        );
    }

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.title}>Profile</Text>
            </View>

            {/* Selected Image */}
            {selectedImage && (
                <View style={styles.imageSection}>
                    <Image
                        source={{ uri: selectedImage.uri }}
                        style={styles.selectedImage}
                        resizeMode="cover"
                        testID="selected-image"
                    />
                </View>
            )}

            {/* IP Information Cards - Same as Dashboard */}
            {ipData && <IPInfoCards ipData={ipData} />}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background.card,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: SPACING.xl,
        backgroundColor: COLORS.background.light,
    },
    emptyText: {
        fontSize: FONT_SIZES.xxxl,
        fontWeight: 'bold',
        color: COLORS.gray[500],
        marginBottom: 10,
    },
    emptySubtext: {
        fontSize: FONT_SIZES.lg,
        color: COLORS.gray[400],
        textAlign: 'center',
    },
    header: {
        paddingTop: 50,
        paddingBottom: 20,
        paddingHorizontal: SPACING.xl,
        backgroundColor: COLORS.ui.header,
    },
    title: {
        fontSize: FONT_SIZES.xxxl,
        fontWeight: 'bold',
        color: COLORS.white,
        textAlign: 'center',
    },
    // Selected Image Section
    imageSection: {
        paddingHorizontal: SPACING.xl,
        paddingVertical: 25,
        backgroundColor: COLORS.background.card,
    },
    selectedImage: {
        width: '100%',
        aspectRatio: 1.5,
        borderRadius: 15,
    },
});

