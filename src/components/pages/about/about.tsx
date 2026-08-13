import './about.css';
import dev from "../../../assets/dev.jpg"
export const About = () => {
  return (
    <div className="about-page">
      <h2>About Cryptonite</h2>
      <p>
        Cryptonite is a single-page React + TypeScript application built for tracking top cryptocurrencies,
        monitoring live price streams, and delivering AI-driven market intelligence.
      </p>





      <div className="dev-container">
        <h3>Developer Profile</h3>
        <div className='dev'>
          <img src={dev} alt="Test Image" />
        </div>
        <p>Created by Shadi boatmna</p>
      </div>
    </div>
  );
};