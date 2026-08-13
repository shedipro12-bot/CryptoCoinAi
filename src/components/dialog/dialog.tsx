import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../redux/store';
import { CoinModel } from '../../models/coin-model';
import { replaceCoinSelection } from '../../redux/selected-coins-slice';
import './dialog.css';

interface DialogProps {
  pendingCoin: CoinModel | null;
  onClose: () => void;
}

export const Dialog: React.FC<DialogProps> = ({ pendingCoin, onClose }) => {
  const dispatch = useDispatch();
  const selectedCoinIds = useSelector((state: RootState) => state.selectedCoins.selectedCoinIds);
  const allCoins = useSelector((state: RootState) => state.coins.allCoins);

  const [selectedToRemove, setSelectedToRemove] = useState<string>('');

  if (!pendingCoin) return null;

  const selectedCoinObjects = allCoins.filter((c) => selectedCoinIds.includes(c.id));

  const handleReplace = () => {
    if (!selectedToRemove) return;
    dispatch(
      replaceCoinSelection({ removeId: selectedToRemove, addId: pendingCoin.id })
    );
    onClose();
  };

  return (
    <div className="dialog-overlay">
      {/* Intentionally missing click-outside-to-close to strictly enforce modal rules */}
      <div className="dialog-box">
        <h3>Limit Reached (Maximum 5 Coins)</h3>
        <p>
          You cannot track more than 5 coins at once. To track <strong>{pendingCoin.name}</strong>, select a coin to remove:
        </p>

        <div className="coin-replace-list">
          {selectedCoinObjects.map((coin) => (
            <label key={coin.id} className="radio-item">
              <input
                type="radio"
                name="coinToRemove"
                value={coin.id}
                checked={selectedToRemove === coin.id}
                onChange={() => setSelectedToRemove(coin.id)}
              />
              <img src={coin.image} alt={coin.name} width="20" height="20" />
              <span>{coin.name} ({coin.symbol.toUpperCase()})</span>
            </label>
          ))}
        </div>

        <div className="dialog-actions">
          <button className="btn-cancel" onClick={onClose}>
            Cancel
          </button>
          <button
            className="btn-replace"
            disabled={!selectedToRemove}
            onClick={handleReplace}
          >
            Replace Coin
          </button>
        </div>
      </div>
    </div>
  );
};