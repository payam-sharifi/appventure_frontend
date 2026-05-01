import React from "react";

import {
  CUSTOMER_BOOKING_DEMO_URL,
  PROVIDER_DASHBOARD_URL,
} from "@/lib/demoUrls";

const Banner = () => (
  <section id="banner">
    <div className="content banner-content-row">
      <header>
        <h2>Bookflow: online buchen, zentral verwalten</h2>
        <p>
          Zwei echte Demos – Kundenbuchung und Anbieter-Dashboard mit Kalender,
          Leistungen und Team. Über den <strong>KI-Agent</strong> lassen sich
          Termine auf beiden Seiten per Chat{" "}
          <strong>buchen, bearbeiten und löschen</strong>.
          <br />
          Klicken Sie rein und probieren Sie den Dialog aus.
        </p>
        <ul className="actions banner-content-row__actions">
          <li>
            <a
              href={CUSTOMER_BOOKING_DEMO_URL}
              className="button primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Kundenbuchung testen
            </a>
          </li>
          <li>
            <a
              href={PROVIDER_DASHBOARD_URL}
              className="button"
              target="_blank"
              rel="noopener noreferrer"
            >
              Anbieter-Dashboard öffnen
            </a>
          </li>
        </ul>
      </header>
      <span className="image">
        <img
          src="/images/bookflowmanual.gif"
          alt="Bookflow: Buchungskalender"
        />
      </span>
    </div>
    <a href="#one" className="goto-next scrolly">
      Weiter
    </a>
  </section>
);

export default Banner;
