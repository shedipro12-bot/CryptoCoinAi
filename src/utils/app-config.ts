class AppConfig {
  public readonly coinsUrl = import.meta.env.VITE_COINS_URL;
  public readonly coinDetailsUrl = import.meta.env.VITE_COIN_DETAILS_URL;
  public readonly realTimePricesUrl = import.meta.env.VITE_REAL_TIME_PRICES_URL;
  public readonly coinMarketDataUrl = import.meta.env.VITE_COIN_MARKET_DATA_URL;
  public readonly openAiChatUrl = import.meta.env.VITE_OPENAI_CHAT_URL;
  public readonly openAiApiKey = import.meta.env.VITE_OPENAI_API_KEY;
  public readonly cryptoCompareApiKey = import.meta.env.VITE_CRYPTOCOMPARE_API_KEY;
  // Returns the endpoint URL for a specific coin's details
  public getCoinDetailsUrl(coinId: string): string {
    return `${this.coinDetailsUrl}${coinId}`;
  }

  // Returns the formatted endpoint URL for real-time prices of multiple symbols
  public getRealTimePricesUrl(symbols: string[]): string {
    const formattedSymbols = symbols.join(',').toLowerCase();

    return `${this.realTimePricesUrl}?tsyms=USD&fsyms=${formattedSymbols}&api_key=${this.cryptoCompareApiKey}`;
}

  // Returns the endpoint URL for a specific coin's market data
  public getCoinMarketDataUrl(coinId: string): string {
    return `${this.coinMarketDataUrl}${coinId}?market_data=true`;
  }
}

// Singleton instance exported for global application use
export const appConfig = new AppConfig();