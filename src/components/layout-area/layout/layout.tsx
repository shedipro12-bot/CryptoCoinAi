import React from 'react';
import { NavBar } from '../nav-bar/nav-bar';
import { Routing } from '../routing/routing';
import './layout.css';
import { Header } from '../header/header';


export const Layout = () => {
  return (
    <div className="layout">
      <header>
        <Header />
        <NavBar />
      </header>


      <section className="parallax-container">

        <div className="hero-content">
          <div className='parallax-hero'>
            <p>Real-Time Cryptocurrency Analytics & AI Intelligence</p>
          </div>
        </div >
      </section>

      <main>
        <Routing />
      </main>
    </div>
  );
};