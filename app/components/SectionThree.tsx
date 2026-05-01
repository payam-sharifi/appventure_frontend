import React from "react";

const SectionThree = () => (
  <section id="three" className="spotlight style3 left">
    <span className="image fit main bottom">
      <img src="images/pic04.jpg" alt="" />
    </span>
    <div className="content">
      <header>
        <h2>Volle Kontrolle im Admin-Bereich</h2>
        <p>Kunden, Leistungen, Teams – Sie bestimmen die Regeln</p>
      </header>
      <p>
        Im Verwaltungsbereich von Bookflow ordnen Sie Ihr Geschäft strukturiert:{" "}
        <strong>Kunden</strong> anlegen und pflegen, <strong>Leistungen</strong>{" "}
        und Preise definieren, <strong>Servicekräfte</strong> bzw. Ressourcen
        zuordnen und
        <strong> Verfügbarkeiten</strong> festlegen. So bleibt Ihre Terminlage
        nachvollziehbar und anpassbar.
      </p>
      <p>
        <strong>Vollständig anpassbar:</strong> Texte, Sprachen, Farben, Ablauf
        und Darstellung richten wir an Ihre Marke und Ihre Prozesse aus – nahezu
        jedes Detail können wir gemeinsam auf Ihre Anforderungen abstimmen.
      </p>
      <ul className="actions">
        <li>
          <a
            href="https://demo-termin.appventuregmbh.com"
            className="button primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Demo ansehen
          </a>
        </li>
      </ul>
    </div>
    <a href="#four" className="goto-next scrolly">
      Weiter
    </a>
  </section>
);

export default SectionThree;
