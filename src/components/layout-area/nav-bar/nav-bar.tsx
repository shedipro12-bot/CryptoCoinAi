
import { NavLink } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../redux/store';
import { setSearchQuery } from '../../../redux/coins-slice';
import './nav-bar.css';

export const NavBar = () => {
  const dispatch = useDispatch();
  const searchQuery = useSelector((state: RootState) => state.coins.searchQuery);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log(`LOG: Search input changed to: ${e.target.value}`);
    dispatch(setSearchQuery(e.target.value));
  };

  return (
    <nav className="nav-bar">
      <div className="nav-brand">
        <h2>Cryptonite</h2>
      </div>
      <div className="nav-links">
        <NavLink to="/home">Home</NavLink>
        <NavLink to="/reports">Live Reports</NavLink>
        <NavLink to="/ai">AI Advisor</NavLink>
        <NavLink to="/about">About</NavLink>
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search coin..."
          value={searchQuery}
          onChange={handleSearchChange}
        />
      </div>
    </nav>
  );
};