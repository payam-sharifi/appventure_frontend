import React from "react";

import {
  CUSTOMER_BOOKING_DEMO_URL,
  PROVIDER_DASHBOARD_URL,
} from "@/lib/demoUrls";

const SectionOne = () => (
  <section id="one"  className="spotlight style1 bottom">
    <span className="image fit main">
      <img src="images/visitagent.png" alt="" />
    </span>
    <div className="content" >
      <div className="container">
        <div className="row">
          <div className="col-4 col-12-medium">
            <header>
              <h2>Bookflow – einfach starten</h2>
              <p>Ihre professionelle Terminbuchung im Web</p>
            </header>
          </div>
          <div className="col-4 col-12-medium">
            <p>
              Mit Bookflow gestalten Sie den Buchungsprozess klar und
              verlässlich: Wenige Schritte für Ihre Kundschaft, ein durchdachtes
              Erlebnis auf dem Smartphone und am Desktop. So wirkt Ihr Auftritt
              seriös – ohne komplizierte Abläufe.
            </p>
          </div>
          <div className="col-4 col-12-medium">
            <p>
              Wir entwickeln für Sie die{" "}
              <strong>Website zur Präsentation</strong> und das{" "}
              <strong>integrierte Terminbuchungssystem</strong> – abgestimmt auf
              Ihr Geschäft, Ihre Leistungen und Ihre Marke.
            </p>
          </div>
        </div>

        <div id="bookflow" style={{ marginTop: "8em" }}>
          <header className="major">
            <h2>So sieht Bookflow aus</h2>
            <p>
              Die Screenshots zeigen die Live-Oberfläche – testen Sie die Demos,
              Buchungsflow und <strong>KI-Agent</strong> auf Kunden- und
              Dashboard-Seite.
            </p>
          </header>

          <div
            style={{
              background: "#e44c65",
              padding: "1.25em 1.5em",
              borderRadius: "8px",
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              alignItems: "center",
              gap: "1.25rem",
              marginBottom: "1.75em",
            }}
          >
            <span className="image" style={{ display: "block", margin: 0 }}>
              <img
                src="/images/adminagent.gif"
                alt="Bookflow: Auswahl der Serviceperson"
                width={160}
                height={346}
                style={{
                  maxWidth: "160px",
                  width: "100%",
                  height: "auto",
                  borderRadius: "6px",
                  display: "block",
                }}
              />
            </span>
            <span className="image" style={{ display: "block", margin: 0 }}>
              <img
                src="/images/bookflowagent.gif"
                alt="Bookflow: Kalender und Verfügbarkeit"
                width={160}
                height={400}
                style={{
                  maxWidth: "160px",
                  width: "100%",
                  height: "auto",
                  borderRadius: "6px",
                  display: "block",
                }}
              />
            </span>
          </div>

          <div
            className="box alt"
            style={{ marginTop: "0", textAlign: "left" }}
          >
            <p>
              <strong>Alles aus einer Hand:</strong> Wir setzen Ihre{" "}
              <strong>Website zur Kundenansprache</strong> und die{" "}
              <strong>Online-Terminbuchung</strong> inklusive{" "}
              <strong>KI-Agent</strong> um – damit Besucher Sie finden,
              Vertrauen fassen und Termine klar sowie per Gespräch buchen können.
            </p>
          
           
          </div>

         
        </div>
      </div>
    </div>
    <a href="#two" className="goto-next scrolly">
      Weiter
    </a>
  </section>
);

export default SectionOne;
