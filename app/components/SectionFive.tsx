import { sendSMS } from "@/services/sendSms";
import React, { useState } from "react";

export default function SectionFive() {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const formData = new FormData(e.currentTarget);
    const input = formData.get("email")?.toString().trim() || "";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\+?[1-9]\d{6,14}$/;

    if (!emailRegex.test(input) && !phoneRegex.test(input)) {
      setSuccess("");
      setError(
        "Bitte geben Sie eine gültige E-Mail-Adresse oder Telefonnummer ein. Telefonnummern müssen die Landesvorwahl enthalten, z. B. +49.",
      );
      return;
    }

    const res = await sendSMS("+4917632136223", input);
    if (res.succes) {
      setError("");
      setSuccess(
        "Vielen Dank, unsere Kollegen melden sich in Kürze – gern besprechen wir Website und Bookflow für Ihr Projekt.",
      );
    }
  };

  return (
    <section id="five" className="wrapper style2 special fade">
      <div className="container">
        <header>
          <h2>Bookflow bestellen &amp; beraten lassen</h2>
          <p>
            Testen Sie zuerst die Demo, dann sprechen wir über Ihre Website und
            Terminbuchung
          </p>
        </header>
        <p
          style={{ maxWidth: "42em", marginLeft: "auto", marginRight: "auto" }}
        >
          Wir realisieren für Sie die{" "}
          <strong>Website zur Kundenansprache</strong> und das{" "}
          <strong>Online-Terminbuchungssystem</strong> – passend zu Branche,
          Team und Prozessen. Schauen Sie in die{" "}
          <a
            href="https://demo-termin.appventuregmbh.com"
            style={{ color: "inherit", borderBottom: "1px dotted" }}
            target="_blank"
            rel="noopener noreferrer"
          >
            Live-Demo
          </a>
          , und teilen Sie uns danach Ihre Wünsche mit – per Formular oder
          WhatsApp.
        </p>
        <div style={{ marginBottom: "10px" }}>
          <a
            style={{ color: "white" }}
            href="https://wa.me/+4915755021428"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
        </div>
        <form method="post" onSubmit={handleSubmit} className="cta">
          <div className="row gtr-uniform gtr-50">
            <div className="col-8 col-12-xsmall">
              <input
                type="text"
                name="email"
                id="email"
                placeholder="Ihre E-Mail oder Telefonnummer (für Rückruf zu Bookflow / Website)"
                required
              />
              {error && (
                <p style={{ color: "black", marginTop: "0.2rem" }}>{error}</p>
              )}
              {success && (
                <p style={{ color: "green", marginTop: "0.2rem" }}>{success}</p>
              )}
            </div>
            <div className="col-4 col-12-xsmall">
              <input
                type="submit"
                value="Anfrage senden"
                className="fit primary"
              />
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
