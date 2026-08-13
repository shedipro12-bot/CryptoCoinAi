import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../redux/store';
import { setCoins } from '../../../redux/coins-slice';
import { coinsService } from '../../../services/coins-service';
import { CoinModel } from '../../../models/coin-model';
import { CoinCard } from '../../coin-area/coin-card/coin-card';
import { Dialog } from '../../dialog/dialog';
import { Spinner } from '../../spinner/spinner';
import './home.css';

export const Home = () => {
  const dispatch = useDispatch();
  const allCoins = useSelector((state: RootState) => state.coins.allCoins);
  const searchQuery = useSelector((state: RootState) => state.coins.searchQuery);

  const [loading, setLoading] = useState(false);
  const [pendingCoin, setPendingCoin] = useState<CoinModel | null>(null);

  useEffect(() => {
    // במידה ואין מטבעות ב-Redux, אנחנו מפעילים את הקריאה לשרת
    if (allCoins.length === 0) {
      // נגדיר פונקציה אסינכרונית פנימית כדי להימנע מקריאות סינכרוניות ישירות
      const fetchTopCoins = async () => {
        try {
          setLoading(true); // נקרא בתוך המשימה האסינכרונית
          const data = await coinsService.getTopCoins();
          dispatch(setCoins(data));
        } catch (err) {
          console.error("Failed to load coins:", err);
        } finally {
          setLoading(false);
        }
      };

      fetchTopCoins();
    }
  }, [allCoins.length, dispatch]);

  const filteredCoins = allCoins.filter(
    (coin) =>
      coin.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      coin.symbol.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="home-page">
      {loading ? (
        <Spinner />
      ) : (
        <div className="coins-grid">
          {filteredCoins.map((coin) => (
            <CoinCard
              key={coin.id}
              coin={coin}
              onAttemptOverLimit={(c) => setPendingCoin(c)}
            />
          ))}
        </div>
      )}

      <Dialog pendingCoin={pendingCoin} onClose={() => setPendingCoin(null)} />
    </div>
  );
};