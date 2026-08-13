import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Key used for persisting selected coins in local storage
const LOCAL_STORAGE_KEY = 'cryptonite_selected_coins';

// Loads saved selected coin IDs from LocalStorage on app initialization
const loadSavedSelectedCoins = (): string[] => {
  try {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

// Defines the state structure for selected coins
interface SelectedCoinsState {
  selectedCoinIds: string[];
}

// Initial state loaded from local storage
const initialState: SelectedCoinsState = {
  selectedCoinIds: loadSavedSelectedCoins(),
};

// Redux slice for managing selected coins persistence and selection limits
export const selectedCoinsSlice = createSlice({
  name: 'selectedCoins',
  initialState,
  reducers: {
    // Toggles coin selection on or off (limited to a maximum of 5 coins)
    toggleCoinSelection: (state, action: PayloadAction<string>) => {
      const coinId = action.payload;
      if (state.selectedCoinIds.includes(coinId)) {
        state.selectedCoinIds = state.selectedCoinIds.filter((id) => id !== coinId);
      } else if (state.selectedCoinIds.length < 5) {
        state.selectedCoinIds.push(coinId);
      }
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state.selectedCoinIds));
    },

    // Removes a specific coin from the selection list
    removeCoinSelection: (state, action: PayloadAction<string>) => {
      state.selectedCoinIds = state.selectedCoinIds.filter((id) => id !== action.payload);
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state.selectedCoinIds));
    },

    // Replaces an existing selected coin with a new one via the dialog box
    replaceCoinSelection: (
      state,
      action: PayloadAction<{ removeId: string; addId: string }>
    ) => {
      state.selectedCoinIds = state.selectedCoinIds.filter(
        (id) => id !== action.payload.removeId
      );
      if (state.selectedCoinIds.length < 5) {
        state.selectedCoinIds.push(action.payload.addId);
      }
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state.selectedCoinIds));
    },
  },
});

// Export generated actions and slice reducer
export const { toggleCoinSelection, removeCoinSelection, replaceCoinSelection } =
  selectedCoinsSlice.actions;
export default selectedCoinsSlice.reducer;