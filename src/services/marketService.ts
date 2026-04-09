import axios from 'axios';

export interface MarketAsset {
  symbol: string;
  name: string;
  price: number;
  change: number;
  trend: 'up' | 'down';
}

export interface HistoricalData {
  date: string;
  price: number;
}

export const marketService = {
  async getTrendingAssets(): Promise<MarketAsset[]> {
    try {
      const response = await axios.get('/api/market/trending');
      return response.data;
    } catch (error) {
      console.error('Error fetching trending assets:', error);
      return [];
    }
  },

  async getAssetHistory(symbol: string): Promise<HistoricalData[]> {
    try {
      const response = await axios.get(`/api/market/history/${symbol}`);
      return response.data.data;
    } catch (error) {
      console.error(`Error fetching history for ${symbol}:`, error);
      return [];
    }
  }
};
