import { BORDER_RADIUS, COLORS, FONT_SIZES, SHADOWS, SPACING } from '@/constants/styles';
import { CryptoTrade } from '@/types';
import { useEffect, useRef, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Dimensions,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { LineChart } from 'react-native-chart-kit';

const BINANCE_WS_URL = 'wss://stream.binance.com:443/ws/btcusdt@aggTrade';
const { width } = Dimensions.get('window');
const CHART_WIDTH = width - 40;
const CHART_HEIGHT = 200;

export default function MarketScreen() {
    const [isConnected, setIsConnected] = useState(false);
    const [trades, setTrades] = useState<CryptoTrade[]>([]);
    const [lastPrice, setLastPrice] = useState<string>('0');
    const [priceChange, setPriceChange] = useState<'up' | 'down' | 'neutral'>('neutral');
    const [priceHistory, setPriceHistory] = useState<number[]>([]);
    const [currentTime, setCurrentTime] = useState<Date>(new Date());
    const wsRef = useRef<WebSocket | null>(null);
    const prevPriceRef = useRef<string>('0');
    const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null);
    const reconnectAttemptsRef = useRef<number>(0);
    const maxReconnectAttempts = 5;

    useEffect(() => {
        connectWebSocket();

        // Update current time every 2 seconds for smoother chart updates
        const timeInterval = setInterval(() => {
            setCurrentTime(new Date());
        }, 2000);

        return () => {
            if (wsRef.current) {
                wsRef.current.close();
            }
            if (reconnectTimeoutRef.current) {
                clearTimeout(reconnectTimeoutRef.current);
            }
            clearInterval(timeInterval);
        };
    }, []);

    const connectWebSocket = () => {
        try {
            const ws = new WebSocket(BINANCE_WS_URL);
            wsRef.current = ws;

            ws.onopen = () => {
                console.log('WebSocket connected');
                setIsConnected(true);
                reconnectAttemptsRef.current = 0; // Reset attempts on successful connection
            };

            ws.onmessage = (event) => {
                try {
                    const trade: CryptoTrade = JSON.parse(event.data);

                    // Update price and determine direction
                    const currentPrice = parseFloat(trade.p);
                    const prevPrice = parseFloat(prevPriceRef.current);

                    if (currentPrice > prevPrice) {
                        setPriceChange('up');
                    } else if (currentPrice < prevPrice) {
                        setPriceChange('down');
                    } else {
                        setPriceChange('neutral');
                    }

                    prevPriceRef.current = trade.p;
                    setLastPrice(trade.p);

                    // Update price history for chart (keep last 25 points for optimal performance)
                    setPriceHistory((prev: number[]) => {
                        const newHistory = [...prev, currentPrice];
                        return newHistory.slice(-25);
                    });

                    // Update trades list (keep last 20 trades)
                    setTrades((prevTrades: CryptoTrade[]) => [trade, ...prevTrades.slice(0, 19)]);

                } catch (error) {
                    console.error('Error parsing trade data:', error);
                }
            };

            ws.onerror = (error) => {
                console.error('WebSocket error:', error);
                Alert.alert('Connection Error', 'Failed to connect to market data');
            };

            ws.onclose = () => {
                console.log('WebSocket disconnected');
                setIsConnected(false);

                // Implement exponential backoff for reconnection
                if (reconnectAttemptsRef.current < maxReconnectAttempts) {
                    const delay = Math.min(1000 * Math.pow(2, reconnectAttemptsRef.current), 30000); // Max 30 seconds
                    console.log(`Attempting to reconnect in ${delay}ms (attempt ${reconnectAttemptsRef.current + 1}/${maxReconnectAttempts})`);

                    reconnectTimeoutRef.current = setTimeout(() => {
                        reconnectAttemptsRef.current++;
                        connectWebSocket();
                    }, delay);
                } else {
                    console.log('Max reconnection attempts reached. Please refresh the app.');
                    Alert.alert(
                        'Connection Lost',
                        'Unable to reconnect to market data. Please refresh the app to try again.',
                        [{ text: 'OK' }]
                    );
                }
            };
        } catch (error) {
            console.error('Error creating WebSocket:', error);
            Alert.alert('Error', 'Failed to establish connection');
        }
    };

    const formatPrice = (price: string): string => {
        return parseFloat(price).toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        });
    };

    const formatQuantity = (quantity: string): string => {
        return parseFloat(quantity).toFixed(6);
    };

    const formatTimestamp = (timestamp: number): string => {
        return new Date(timestamp).toLocaleTimeString();
    };

    // Render professional line chart
    const renderChart = () => {
        if (priceHistory.length < 2) {
            return (
                <View style={styles.chartPlaceholder}>
                    <Text style={styles.chartPlaceholderText}>Waiting for data...</Text>
                </View>
            );
        }

        // Prepare data for the chart (last 15 data points for optimal performance)
        const chartData = priceHistory.slice(-15);

        // Create proper labels (show fewer labels for better readability)
        const labels = chartData.map((_, index) => {
            // Show every 4th label, but ensure the last label doesn't overlap
            if (index % 4 === 0) {
                // Calculate time based on current time and data position
                const secondsAgo = (chartData.length - index - 1) * 2; // 2 seconds per data point
                const time = new Date(currentTime.getTime() - secondsAgo * 1000);
                return time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
            }
            return '';
        });

        const chartConfig = {
            backgroundColor: COLORS.white,
            backgroundGradientFrom: COLORS.white,
            backgroundGradientTo: COLORS.white,
            decimalPlaces: 2,
            color: (opacity = 1) => `rgba(85, 104, 254, ${opacity})`,
            labelColor: (opacity = 1) => `rgba(102, 102, 102, ${opacity})`,
            style: {
                borderRadius: 16,
            },
            propsForDots: {
                r: '3',
                strokeWidth: '1',
                stroke: COLORS.ui.chartLine,
                fill: COLORS.white,
            },
            propsForBackgroundLines: {
                strokeDasharray: '',
                stroke: COLORS.gray[100],
                strokeWidth: 1,
            },
            formatYLabel: (value: string) => {
                const numValue = parseFloat(value);
                if (numValue >= 1000) {
                    return `$${(numValue / 1000).toFixed(1)}K`;
                }
                return `$${numValue.toFixed(0)}`;
            },
            formatXLabel: (value: string) => {
                return value;
            },
        };

        return (
            <View style={styles.chartContainer}>
                <Text style={styles.chartTitle}>BTC/USDT Price Chart</Text>
                <LineChart
                    data={{
                        labels: labels,
                        datasets: [
                            {
                                data: chartData,
                                color: (opacity = 1) => `rgba(85, 104, 254, ${opacity})`,
                                strokeWidth: 3,
                            },
                        ],
                    }}
                    width={CHART_WIDTH}
                    height={CHART_HEIGHT}
                    chartConfig={chartConfig}
                    bezier
                    style={styles.chart}
                    withDots={true}
                    withShadow={false}
                    withScrollableDot={false}
                    withInnerLines={true}
                    withOuterLines={true}
                    withVerticalLines={false}
                    withHorizontalLines={true}
                />
            </View>
        );
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Market Data</Text>
                <View style={styles.subtitleContainer}>
                    <Text style={styles.subtitle}>BTC/USDT</Text>
                    <View style={[styles.statusIndicator, isConnected ? styles.connected : styles.disconnected]}>
                        <Text style={styles.statusText}>{isConnected ? 'Live' : 'Disconnected'}</Text>
                    </View>
                </View>
            </View>

            {!isConnected ? (
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color={COLORS.info} />
                    <Text style={styles.loadingText}>Connecting to market data...</Text>
                </View>
            ) : (
                <ScrollView contentContainerStyle={styles.contentContainer}>
                    {/* Chart Section */}
                    <View style={styles.chartSection}>
                        {renderChart()}

                        {/* Price Display Below Chart */}
                        <View style={styles.priceDisplayContainer}>
                            <View style={styles.priceRow}>
                                <Text style={[
                                    styles.currentPriceText,
                                    priceChange === 'up' && styles.priceUp,
                                    priceChange === 'down' && styles.priceDown,
                                ]}>
                                    ${formatPrice(lastPrice)}
                                </Text>
                                {priceChange !== 'neutral' && (
                                    <Text style={[
                                        styles.priceIndicator,
                                        priceChange === 'up' ? styles.priceUp : styles.priceDown,
                                    ]}>
                                        {priceChange === 'up' ? '↗' : '↘'}
                                    </Text>
                                )}
                            </View>
                            <Text style={styles.priceSubtext}>Live BTC/USDT Price</Text>
                        </View>
                    </View>
                    <View style={styles.tradesSection}>
                        <Text style={styles.sectionTitle}>Recent Trades</Text>
                        <View style={styles.tradesHeader}>
                            <Text style={[styles.tradesHeaderText, { flex: 2 }]}>Time</Text>
                            <Text style={[styles.tradesHeaderText, { flex: 2, textAlign: 'right' }]}>Price (USDT)</Text>
                            <Text style={[styles.tradesHeaderText, { flex: 2, textAlign: 'right' }]}>Amount (BTC)</Text>
                        </View>

                        {trades.map((trade: CryptoTrade, index: number) => (
                            <View key={`${trade.a}-${index}`} style={styles.tradeRow}>
                                <Text style={[styles.tradeText, { flex: 2 }]}>
                                    {formatTimestamp(trade.T)}
                                </Text>
                                <Text
                                    style={[
                                        styles.tradeText,
                                        { flex: 2, textAlign: 'right' },
                                        trade.m ? styles.sellTrade : styles.buyTrade,
                                    ]}
                                >
                                    {formatPrice(trade.p)}
                                </Text>
                                <Text style={[styles.tradeText, { flex: 2, textAlign: 'right' }]}>
                                    {formatQuantity(trade.q)}
                                </Text>
                            </View>
                        ))}
                    </View>
                </ScrollView>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background.light,
    },
    header: {
        padding: SPACING.xl,
        paddingTop: 50,
        backgroundColor: COLORS.ui.header,
        borderBottomWidth: 0,
    },
    title: {
        fontSize: FONT_SIZES.xxxl,
        fontWeight: 'bold',
        color: COLORS.white,
        textAlign: 'center',
        marginBottom: 10,
    },
    subtitleContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 10,
    },
    subtitle: {
        fontSize: FONT_SIZES.xl,
        fontWeight: '600',
        color: COLORS.white,
    },
    statusIndicator: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    connected: {
        backgroundColor: COLORS.ui.liveStatus,
    },
    disconnected: {
        backgroundColor: COLORS.ui.disconnectedStatus,
    },
    statusText: {
        color: COLORS.white,
        fontSize: FONT_SIZES.sm,
        fontWeight: 'bold',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        marginTop: 15,
        fontSize: FONT_SIZES.lg,
        color: COLORS.gray[500],
    },
    contentContainer: {
        paddingBottom: 40,
    },
    // Chart Section
    chartSection: {
        backgroundColor: COLORS.gray[50],
        padding: SPACING.xl,
        marginBottom: 15,
    },
    chartContainer: {
        backgroundColor: COLORS.white,
        borderRadius: BORDER_RADIUS.md,
        padding: 15,
        alignItems: 'center',
        justifyContent: 'center',
    },
    chartTitle: {
        fontSize: FONT_SIZES.lg,
        fontWeight: 'bold',
        color: COLORS.gray[600],
        marginBottom: 10,
        textAlign: 'center',
    },
    chart: {
        borderRadius: 12,
    },
    chartPlaceholder: {
        width: CHART_WIDTH,
        height: CHART_HEIGHT,
        backgroundColor: COLORS.gray[50],
        borderRadius: BORDER_RADIUS.md,
        justifyContent: 'center',
        alignItems: 'center',
    },
    chartPlaceholderText: {
        color: COLORS.gray[400],
        fontSize: FONT_SIZES.lg,
    },
    priceDisplayContainer: {
        marginTop: 25,
        alignItems: 'center',
        paddingVertical: 15,
    },
    priceRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    currentPriceText: {
        fontSize: 36,
        fontWeight: 'bold',
        color: COLORS.gray[600],
        letterSpacing: 0.5,
    },
    priceIndicator: {
        fontSize: 32,
        marginLeft: 12,
        fontWeight: 'bold',
    },
    priceSubtext: {
        fontSize: FONT_SIZES.md,
        color: COLORS.gray[500],
        marginTop: 8,
        fontWeight: '500',
    },
    priceUp: {
        color: COLORS.ui.priceUp,
    },
    priceDown: {
        color: COLORS.ui.priceDown,
    },
    tradesSection: {
        backgroundColor: COLORS.white,
        marginHorizontal: SPACING.xl,
        borderRadius: BORDER_RADIUS.md,
        padding: 15,
        ...SHADOWS.sm,
    },
    sectionTitle: {
        fontSize: FONT_SIZES.xl,
        fontWeight: 'bold',
        color: COLORS.gray[600],
        marginBottom: 15,
    },
    tradesHeader: {
        flexDirection: 'row',
        paddingBottom: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
        marginBottom: 10,
    },
    tradesHeaderText: {
        fontSize: FONT_SIZES.md,
        fontWeight: 'bold',
        color: COLORS.gray[500],
    },
    tradeRow: {
        flexDirection: 'row',
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    tradeText: {
        fontSize: 13,
        color: COLORS.gray[600],
    },
    buyTrade: {
        color: COLORS.ui.priceUp,
        fontWeight: '600',
    },
    sellTrade: {
        color: COLORS.ui.priceDown,
        fontWeight: '600',
    },
});

