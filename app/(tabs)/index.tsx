import { ErrorBoundary } from '@/components/ErrorBoundary';
import { IPInfoCards } from '@/components/IPInfoCards';
import { SLIDER_IMAGES } from '@/constants/sliderImages';
import { BORDER_RADIUS, COLORS, FONT_SIZES, SHADOWS, SPACING as SPACING_CONSTANTS } from '@/constants/styles';
import { useAppContext } from '@/context/AppContext';
import { fetchIPData } from '@/services/ipService';
import { getIPValidationError } from '@/utils/validation';
import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Animated,
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const { width } = Dimensions.get('window');
const ITEM_WIDTH = width * 0.68;
const SPACING = 10;

export default function HomeScreen() {
  const { ipData, setIpData, setSelectedImage } = useAppContext();
  const [ipInput, setIpInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollX = useRef(new Animated.Value(0)).current;
  const scrollViewRef = useRef<ScrollView>(null);

  // Auto-detect current IP on mount
  useEffect(() => {
    detectCurrentIP();
  }, []);

  // Auto-select first image on mount
  useEffect(() => {
    if (SLIDER_IMAGES.length > 0) {
      setSelectedImage(SLIDER_IMAGES[0]);
    }
  }, [setSelectedImage]);

  const detectCurrentIP = async () => {
    setLoading(true);
    try {
      const data = await fetchIPData();
      if (data.success) {
        setIpData(data);
      }
    } catch (error) {
      console.error('Failed to fetch IP data');
    } finally {
      setLoading(false);
    }
  };

  const handleLookupIP = async () => {
    const validationError = getIPValidationError(ipInput);
    if (validationError) {
      Alert.alert('Invalid Input', validationError);
      return;
    }

    setLoading(true);
    try {
      const data = await fetchIPData(ipInput.trim());
      if (data.success) {
        setIpData(data);
        setIpInput('');
      } else {
        Alert.alert('Error', 'Invalid IP address or lookup failed');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to fetch IP data');
    } finally {
      setLoading(false);
    }
  };

  const handleImagePress = (image: any, index: number) => {
    setSelectedImage(image);
    setActiveIndex(index);
    // Scroll to the selected image
    scrollViewRef.current?.scrollTo({
      x: index * (ITEM_WIDTH + SPACING),
      animated: true,
    });
  };

  return (
    <ErrorBoundary>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header with gradient background */}
        <View style={styles.headerSection}>
          <Text style={styles.headerTitle}>Dashboard</Text>

          <View style={styles.trackerSection}>
            <Text style={styles.trackerTitle}>IP Tracker</Text>

            {/* Search Bar */}
            <View style={styles.searchContainer}>
              <TextInput
                style={styles.searchInput}
                placeholder="Search for any IP address"
                placeholderTextColor={COLORS.gray[400]}
                value={ipInput}
                onChangeText={setIpInput}
                editable={!loading}
              />
              <TouchableOpacity
                style={styles.searchButton}
                onPress={handleLookupIP}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color={COLORS.white} size="small" />
                ) : (
                  <Text style={styles.searchButtonText}>{'>'}</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* IP Information Cards */}
        {ipData && <IPInfoCards ipData={ipData} />}

        {/* Image Carousel */}
        <View style={styles.carouselSection}>
          <Animated.ScrollView
            ref={scrollViewRef}
            horizontal
            pagingEnabled={false}
            decelerationRate="fast"
            snapToInterval={ITEM_WIDTH + SPACING}
            snapToAlignment="start"
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.carouselContent}
            onScroll={Animated.event(
              [{ nativeEvent: { contentOffset: { x: scrollX } } }],
              { useNativeDriver: true }
            )}
            scrollEventThrottle={16}
            onMomentumScrollEnd={(event) => {
              const contentOffsetX = event.nativeEvent.contentOffset.x;
              const index = Math.round(contentOffsetX / (ITEM_WIDTH + SPACING));
              setActiveIndex(index);
              // Auto-select the centered image
              if (SLIDER_IMAGES[index]) {
                setSelectedImage(SLIDER_IMAGES[index]);
              }
            }}
          >
            {SLIDER_IMAGES.map((image, index) => {
              const inputRange = [
                (index - 1) * (ITEM_WIDTH + SPACING),
                index * (ITEM_WIDTH + SPACING),
                (index + 1) * (ITEM_WIDTH + SPACING),
              ];

              const scale = scrollX.interpolate({
                inputRange,
                outputRange: [0.85, 1, 0.85],
                extrapolate: 'clamp',
              });

              const opacity = scrollX.interpolate({
                inputRange,
                outputRange: [0.7, 1, 0.7],
                extrapolate: 'clamp',
              });

              return (
                <TouchableOpacity
                  key={image.id}
                  style={styles.carouselItem}
                  onPress={() => handleImagePress(image, index)}
                  activeOpacity={0.9}
                >
                  <Animated.View
                    style={[
                      styles.imageWrapper,
                      {
                        transform: [{ scale }],
                        opacity,
                      },
                      activeIndex === index && styles.imageWrapperActive,
                    ]}
                  >
                    <Image
                      source={{ uri: image.uri }}
                      style={styles.carouselImage}
                      resizeMode="cover"
                    />
                  </Animated.View>
                </TouchableOpacity>
              );
            })}
          </Animated.ScrollView>
        </View>
      </ScrollView>
    </ErrorBoundary>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background.card,
  },
  // Header Section with Gradient
  headerSection: {
    backgroundColor: COLORS.ui.header,
    paddingTop: 50,
    paddingBottom: 40,
    paddingHorizontal: SPACING_CONSTANTS.xl,
  },
  headerTitle: {
    fontSize: FONT_SIZES.xxxl,
    fontWeight: 'bold',
    color: COLORS.white,
    textAlign: 'center',
    marginBottom: 30,
  },
  // IP Tracker Section
  trackerSection: {
    alignItems: 'center',
  },
  trackerTitle: {
    fontSize: FONT_SIZES.xxxxl,
    fontWeight: 'bold',
    color: COLORS.white,
    marginBottom: 30,
    letterSpacing: 0.5,
  },
  // Search Container
  searchContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
    width: '100%',
    maxWidth: 400,
    ...SHADOWS.sm,
  },
  searchInput: {
    flex: 1,
    paddingHorizontal: SPACING_CONSTANTS.xl,
    paddingVertical: 18,
    fontSize: FONT_SIZES.lg,
    color: COLORS.gray[600],
  },
  searchButton: {
    backgroundColor: COLORS.black,
    paddingHorizontal: 25,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 60,
  },
  searchButtonText: {
    color: COLORS.white,
    fontSize: FONT_SIZES.xxxl,
    fontWeight: 'bold',
  },
  // Image Carousel
  carouselSection: {
    paddingVertical: 30,
  },
  carouselContent: {
    alignItems: 'center',
    paddingLeft: (width - ITEM_WIDTH) / 2 - SPACING / 2,
    paddingRight: (width - ITEM_WIDTH) / 2 - SPACING / 2,
  },
  carouselItem: {
    width: ITEM_WIDTH,
    marginHorizontal: SPACING / 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageWrapper: {
    width: ITEM_WIDTH,
    aspectRatio: 1.5,
    borderRadius: BORDER_RADIUS.xl,
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: COLORS.gray[200],
    backgroundColor: COLORS.white,
  },
  imageWrapperActive: {
    borderColor: COLORS.ui.activeBorder,
    borderWidth: 5,
    shadowColor: COLORS.ui.activeBorder,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 10,
  },
  carouselImage: {
    width: '100%',
    height: '100%',
  },
});
