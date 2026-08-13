import axios from 'axios';
import { appConfig } from '../utils/app-config';
import { CoinModel } from '../models/coin-model';
import { CoinDetailsModel } from '../models/coin-details';

class CoinsService {
  // 1. Fetch top 100 cryptocurrencies for Home page
  public async getTopCoins(): Promise<CoinModel[]> {
    console.log("LOG: Executing getTopCoins service request");
    const response = await axios.get<CoinModel[]>(appConfig.coinsUrl);
    return response.data;
  }

  // 2. Fetch specific coin exchange rates for "More Info"
  public async getCoinDetails(coinId: string): Promise<CoinDetailsModel> {
    console.log(`LOG:  getCoinDetails service request for: ${coinId}`);
    const url = appConfig.getCoinDetailsUrl(coinId);
    const response = await axios.get(url);
    const prices = response.data.market_data.current_price;

    return {
      usd: prices.usd,
      eur: prices.eur,
      ils: prices.ils,
      timestamp: Date.now(),
    };
  }

  // 3. Single single-endpoint call for Real-Time chart reports
  public async getRealTimePrices(symbols: string[]): Promise<Record<string, { USD: number }>> {
    console.log("LOG: Executing getRealTimePrices batched service request");
    if (symbols.length === 0) return {};
    const url = appConfig.getRealTimePricesUrl(symbols);
    const response = await axios.get(url);
    return response.data;
  }

  // 4. Fetch market trends for AI recommendation
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  public async getCoinMarketData(coinId: string): Promise<any> {
    console.log(`LOG: Executing getCoinMarketData service request for ID: ${coinId}`);
    const url = appConfig.getCoinMarketDataUrl(coinId);
    const response = await axios.get(url);
    const coinData = response.data;
    const marketData = coinData.market_data;

    return {
      name: coinData.name,
      current_price_usd: marketData.current_price?.usd || 0,
      market_cap_usd: marketData.market_cap?.usd || 0,
      volume_24h_usd: marketData.total_volume?.usd || 0,
      price_change_percentage_30d_in_currency: marketData.price_change_percentage_30d_in_currency?.usd || 0,
      price_change_percentage_60d_in_currency: marketData.price_change_percentage_60d_in_currency?.usd || 0,
      price_change_percentage_200d_in_currency: marketData.price_change_percentage_200d_in_currency?.usd || 0,
    };
  }
}

export const coinsService = new CoinsService();