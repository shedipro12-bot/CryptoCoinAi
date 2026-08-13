import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../redux/store';
import { CoinModel } from '../../../models/coin-model';
import { setCoinDetailsCache } from '../../../redux/coins-slice';
import { toggleCoinSelection } from '../../../redux/selected-coins-slice';
import { coinsService } from '../../../services/coins-service';
import { CoinDetails } from '../coin-details/coin-details';
import './coin-card.css';

interface CoinCardProps {
  coin: CoinModel;
  onAttemptOverLimit: (coin: CoinModel) => void;
}

export const CoinCard: React.FC<CoinCardProps> = ({ coin, onAttemptOverLimit }) => {
  const dispatch = useDispatch();
  const selectedCoinIds = useSelector((state: RootState) => state.selectedCoins.selectedCoinIds);
  const detailsCache = useSelector((state: RootState) => state.coins.detailsCache);

  const [showDetails, setShowDetails] = useState(false);
  const [loadingDetails, setLoadingDetails] = useState(false);

  const isSelected = selectedCoinIds.includes(coin.id);

  const handleToggle = () => {
    if (!isSelected && selectedCoinIds.length >= 5) {
      onAttemptOverLimit(coin);
      return;
    }
    dispatch(toggleCoinSelection(coin.id));
  };

  const handleMoreInfo = async () => {
    if (showDetails) {
      setShowDetails(false);
      return;
    }

    const cached = detailsCache[coin.id];
    const TWO_MINUTES_MS = 2 * 60 * 1000;

    // 2-Minute Caching Rule: If cache exists and is under 2 mins old, reuse it!
    if (cached && Date.now() - cached.timestamp < TWO_MINUTES_MS) {
      setShowDetails(true);
      return;
    }

    try {
      setLoadingDetails(true);
      setShowDetails(true);
      const details = await coinsService.getCoinDetails(coin.id);
      dispatch(setCoinDetailsCache({ coinId: coin.id, details }));
    } catch (err) {
      console.error('Failed to fetch details:', err);
    } finally {
      setLoadingDetails(false);
    }
  };

  return (
    <div className="coin-card">
      <div className="card-header">
        <img src={coin.image} alt={coin.name} className="coin-icon" />
        <div className="coin-title">
          <span className="coin-symbol">{coin.symbol.toUpperCase()}</span>
          <span className="coin-name">{coin.name}</span>
        </div>
      </div>

      <div className="card-body">
        <button className="btn-more-info" onClick={handleMoreInfo}>
          {showDetails ? 'Hide Info' : 'More Info'}
        </button>

        <label className="switch">
          <input type="checkbox" checked={isSelected} onChange={handleToggle} />
          <span className="slider round"></span>
        </label>
      </div>

      {showDetails && (
        <CoinDetails details={detailsCache[coin.id] || null} loading={loadingDetails} />
      )}
    </div>
  );
};