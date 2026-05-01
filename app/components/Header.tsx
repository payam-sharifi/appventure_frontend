import React from "react";

const DEMO_URL = "https://demo-termin.appventuregmbh.com";

const Header = () => (
  <header id="header">
    <h1 id="logo">
      <a href="/">Bookflow · Appventure</a>
    </h1>
    <nav id="nav">
      <ul>
        <li>
          <a href="/">Startseite</a>
        </li>
        <li>
          <a href="#bookflow">Bookflow</a>
        </li>
        <li>
          <a href="#four">Leistungen</a>
        </li>
        <li>
          <a href={DEMO_URL} target="_blank" rel="noopener noreferrer">
            Live-Demo
          </a>
        </li>
        <li>
          <a href="#five" className="button primary">
            Kontakt
          </a>
        </li>
      </ul>
    </nav>
  </header>
);

export default Header;
