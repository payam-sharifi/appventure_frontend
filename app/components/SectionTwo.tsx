import React from "react";

const DEMO_URL = "https://demo-termin.appventuregmbh.com";

const SectionTwo = () => (
  <section id="two" className="spotlight style2 right">
    <span className="image fit main">
      <img src="/images/pic03.jpg" alt="" />
    </span>
    <div className="content">
      <header>
        <h2>Professionell auftreten – für Ihre Kundschaft</h2>
        <p>Terminbuchung in wenigen Klicks</p>
      </header>
      <p>
        Bookflow macht den Ablauf für Ihre Kundinnen und Kunden so einfach wie
        möglich: Leistung wählen, Anbieter oder Ressource auswählen, Datum und
        Uhrzeit finden – ohne Umwege. So bleibt der Eindruck professionell und
        Ihr Alltag entlastet sich von unnötigen Telefonaten und E-Mail-Pingpong.
      </p>
      <p>
        Sie möchten sehen, wie sich das anfühlt? In der{" "}
        <a href={DEMO_URL} target="_blank" rel="noopener noreferrer">
          Live-Demo
        </a>{" "}
        können Sie den kompletten Buchungsweg ausprobieren – überzeugen Sie sich
        selbst, bevor Sie sich entscheiden.
      </p>
    </div>
    <a href="#three" className="goto-next scrolly">
      Weiter
    </a>
  </section>
);

export default SectionTwo;
