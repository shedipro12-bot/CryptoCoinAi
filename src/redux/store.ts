import { configureStore } from '@reduxjs/toolkit';
import coinsReducer from './coins-slice';
import selectedCoinsReducer from './selected-coins-slice';

// Configures the Redux store with coins and selected coins reducers
export const store = configureStore({
  reducer: {
    coins: coinsReducer,
    selectedCoins: selectedCoinsReducer,
  },
});

// Infers the RootState type from the store itself
export type RootState = ReturnType<typeof store.getState>;

// Infers the AppDispatch type for typed dispatch hooks
export type AppDispatch = typeof store.dispatch;