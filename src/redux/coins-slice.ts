import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CoinModel } from '../models/coin-model';
import { CoinDetailsModel } from '../models/coin-details';

// Defines the structure of the coins slice state
interface CoinsState {
    allCoins: CoinModel[];
    searchQuery: string;
    detailsCache: Record<string, CoinDetailsModel>;
}

// Initial state values for the coins slice
const initialState: CoinsState = {
    allCoins: [],
    searchQuery: '',
    detailsCache: {},
};

// Redux slice for managing coins data, search queries, and details cache
export const coinsSlice = createSlice({
    name: 'coins',
    initialState,
    reducers: {
        // Updates the list of all coins in the state
        setCoins: (state, action: PayloadAction<CoinModel[]>) => {
            console.log("LOG: Redux Action - setCoins triggered with count:", action.payload.length);
            state.allCoins = action.payload;
        },
        // Updates the current search filter query
        setSearchQuery: (state, action: PayloadAction<string>) => {
            console.log("LOG: Redux Action - setSearchQuery triggered with query:", action.payload);
            state.searchQuery = action.payload;
        },
        // Caches detailed information for a specific coin by ID
        setCoinDetailsCache: (
            state,
            action: PayloadAction<{ coinId: string; details: CoinDetailsModel }>
        ) => {
            console.log(`LOG: Redux Action - setCoinDetailsCache triggered for: ${action.payload.coinId}`);
            state.detailsCache[action.payload.coinId] = action.payload.details;
        },
    },
});

// Export generated actions and slice reducer
export const { setCoins, setSearchQuery, setCoinDetailsCache } = coinsSlice.actions;
export default coinsSlice.reducer;