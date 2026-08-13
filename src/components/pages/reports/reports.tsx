import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/store';
import { coinsService } from '../../../services/coins-service';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer
} from 'recharts';
import './reports.css';

export const Reports: React.FC = () => {
    console.log("LOG: Rendering Reports page component");

    // Retrieve global state
    const selectedCoinIds = useSelector((state: RootState) => state.selectedCoins.selectedCoinIds);
    const allCoins = useSelector((state: RootState) => state.coins.allCoins);

    // State to hold historical data points for the graph
    const [chartData, setChartData] = useState<any[]>([]);

    // Map selected IDs to their respective symbols
    const selectedCoins = allCoins.filter((c) => selectedCoinIds.includes(c.id));
    const symbols = selectedCoins.map((c) => c.symbol.toUpperCase());
    const symbolsString = symbols.join(',');

    useEffect(() => {
        console.log("LOG: Reports polling useEffect initialized");
        if (!symbolsString) return;

        const currentSymbols = symbolsString.split(',');

        const fetchPrices = async () => {
            try {
                console.log("LOG: Executing single 1-second real-time price poll for all selected coins");

                // Fetch batched data in a single request
                const response = await coinsService.getRealTimePrices(currentSymbols);

                const time = new Date().toLocaleTimeString();
                const newDataPoint: any = { time };

                // Extract only the USD value as required by the specification
                Object.keys(response).forEach((sym) => {
                    newDataPoint[sym] = response[sym].USD;
                });

                setChartData((prev) => {
                    const updatedData = [...prev, newDataPoint];
                    // Keep only the last 20 data points to prevent the graph from becoming cluttered
                    return updatedData.length > 20 ? updatedData.slice(updatedData.length - 20) : updatedData;
                });
            } catch (err) {
                console.error("LOG ERROR: Polling network error:", err);
            }
        };

        // Initial fetch and interval setup (1 fetch per second)
        fetchPrices();
        const intervalId = setInterval(fetchPrices, 1000);

        return () => {
            console.log("LOG: Component unmounting - Cleaning up real-time polling interval");
            clearInterval(intervalId);
        };
    }, [symbolsString]);

    // Dynamic color array for rendering multiple lines clearly
    const lineColors = ['#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#d0ed57'];

    if (selectedCoinIds.length === 0) {
        return (
            <div className="reports-empty">
                <h2>No Coins Selected</h2>
                <p>Please return to the Home page and select up to 5 coins using the toggles.</p>
            </div>
        );
    }

    return (
        <div className="reports-page">
            <h2>Real-Time Live Prices (USD)</h2>
            <div className="chart-container" style={{ width: '100%', height: '500px', marginTop: '30px' }}>
                <ResponsiveContainer>
                    <LineChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                        <XAxis dataKey="time" stroke="#cbd5e1" />
                        <YAxis stroke="#cbd5e1" domain={['auto', 'auto']} />
                        <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }} />
                        <Legend />
                        {symbols.map((sym, index) => (
                            <Line
                                key={sym}
                                type="monotone"
                                dataKey={sym}
                                stroke={lineColors[index % lineColors.length]}
                                strokeWidth={2}
                                isAnimationActive={false} // Disabled to prevent visual jittering on 1-second updates
                            />
                        ))}
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};