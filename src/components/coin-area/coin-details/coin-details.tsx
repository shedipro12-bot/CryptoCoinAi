import React from 'react';
import { CoinDetailsModel } from '../../../models/coin-details';
import './coin-details.css';

interface CoinDetailsProps {
  details: CoinDetailsModel | null;
  loading: boolean;
}

export const CoinDetails: React.FC<CoinDetailsProps> = ({ details, loading }) => {
  if (loading) return <div className="details-loader">Loading live prices...</div>;
  if (!details) return null;

  return (
    <div className="coin-details-container">
      <p>💵 <strong>${details.usd.toLocaleString()}</strong> USD</p>
      <p>💶 <strong>€{details.eur.toLocaleString()}</strong> EUR</p>
      <p>₪ <strong>₪{details.ils.toLocaleString()}</strong> ILS</p>
    </div>
  );
};