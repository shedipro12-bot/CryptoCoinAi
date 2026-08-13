import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/store';
import { coinsService } from '../../../services/coins-service';
import './ai.css';
import { appConfig } from '../../../utils/app-config';

// Main AI component: manages selected coins from Redux, loading states, and AI recommendations.
export const Ai = () => {
    const selectedCoinIds = useSelector((state: RootState) => state.selectedCoins.selectedCoinIds);
    const allCoins = useSelector((state: RootState) => state.coins.allCoins);

    const [loadingCoinId, setLoadingCoinId] = useState<string | null>(null);
    const [recommendations, setRecommendations] = useState<Record<string, string>>({});

    // Filter all coins to keep only the ones selected by the user.
    const selectedCoins = allCoins.filter((c) => selectedCoinIds.includes(c.id));

    // Fetches market data for the given coinId, builds a prompt, and retrieves a recommendation from OpenAI.
    const handleGetRecommendation = async (coinId: string) => {
        try {
            // Set loading state for the specific coin to disable the button.
            setLoadingCoinId(coinId);

            // Fetch the latest market data for the coin.
            const marketData = await coinsService.getCoinMarketData(coinId);

            const apiKey = appConfig.openAiApiKey;

            // Ensure the OpenAI API key is available before proceeding.
            if (!apiKey) {
                setRecommendations((prev) => ({
                    ...prev,
                    [coinId]: 'API Key Error: OpenAI API key is missing.',
                }));
                return;
            }

            // Construct the prompt with stringified market data.
            const prompt = `Analyze this cryptocurrency market data and advise whether to BUY, HOLD, or SELL with a concise financial explanation:\n${JSON.stringify(
                marketData,
                null,
                2
            )}`;

            // Send POST request to OpenAI Chat Completions API.
            const response = await fetch(
                'https://api.openai.com/v1/chat/completions',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${appConfig.openAiApiKey}`
                    },
                    body: JSON.stringify({
                        model: 'gpt-4o-mini',
                        messages: [{ role: 'user', content: prompt }]
                    }),
                }
            );

            const data = await response.json();

            // Extract the AI response based on OpenAI's response structure.
            const answer = data.choices?.[0]?.message?.content || 'No response from AI.';

            // Update the recommendations state with the result.
            setRecommendations((prev) => ({ ...prev, [coinId]: answer }));
        } catch (err) {
            // Handle network or API errors gracefully.
            console.error(err);
            setRecommendations((prev) => ({ ...prev, [coinId]: 'Failed to generate recommendation.' }));
        } finally {
            // Clear the loading state regardless of success or failure.
            setLoadingCoinId(null);
        }
    };

    // Render empty state if no coins are selected.
    if (selectedCoinIds.length === 0) {
        return (
            <div className="ai-empty">
                <h2>No Coins Selected</h2>
                <p>Please select up to 5 coins on the Home page to analyze them with AI.</p>
            </div>
        );
    }

    // Render the main AI dashboard and coin cards.
    return (
        <div className="ai-page">
            <h2>AI Investment Advisor</h2>
            <div className="ai-coin-list">
                {selectedCoins.map((coin) => (
                    <div key={coin.id} className="ai-coin-card">
                        <div className="ai-coin-header">
                            <img src={coin.image} alt={coin.name} width="30" height="30" />
                            <h3>{coin.name} ({coin.symbol.toUpperCase()})</h3>
                            <button
                                className="btn-ai"
                                disabled={loadingCoinId === coin.id}
                                onClick={() => handleGetRecommendation(coin.id)}
                            >
                                {loadingCoinId === coin.id ? 'Analyzing...' : 'Get AI Advice'}
                            </button>
                        </div>

                        {recommendations[coin.id] && (
                            <div className="ai-recommendation-box">
                                <p>{recommendations[coin.id]}</p>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};