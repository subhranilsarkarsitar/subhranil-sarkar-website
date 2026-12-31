import React, { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import "./Payments.css";

const UPI_ID = "sitarandus@sbi";
// Exactly what the SBI "Scan & Pay" QR encodes (decoded from UPI_QR.png)
const UPI_LINK =
  "upi://pay?pa=sitarandus@sbi&pn=SITAR%20AND%20US&mc=7407&tr=&tn=&am=&cu=INR&url=&mode=02&purpose=00&orgid=180102&sign=MEUCIH488gkqlIaaTKQdqn3toF9Xa6bkxG+QIJUaln8N/ed3AiEA0NpSaPPTmucAobUfLJrFehNm9UowbxsUuU62m69A+bQ=";

const BANK = [
  { label: "Account name", value: "Sitar and Us" },
  { label: "Bank", value: "State Bank of India" },
  { label: "Account no.", value: "44071252551" },
  { label: "IFSC", value: "SBIN0003691" },
  { label: "SWIFT / BIC", value: "SBININBBFXD*" },
  {
    label: "SBI branch address",
    value: ["19, Chetla Central Road, Calcutta,", "West Bengal - 700027"],
  },
  {
    label: "Registered address",
    value: ["Sitar and Us", "101A/1/D2, Rakhal Das Auddy Road,", "Chetla, Kolkata - 700027"],
  },
];

// UPI apps offered on phones (WhatsApp deliberately left out).
// Android opens the named app directly (or its Play Store page if it isn't installed);
// iPhone only supports apps with a known link scheme.
const UPI_QUERY = UPI_LINK.slice("upi://pay?".length);
const PAY_APPS = [
  { name: "PhonePe", android: "com.phonepe.app", ios: "phonepe://pay?" },
  { name: "Google Pay", android: "com.google.android.apps.nbu.paisa.user", ios: "gpay://upi/pay?" },
  { name: "Paytm", android: "net.one97.paytm", ios: "paytmmp://pay?" },
  { name: "BHIM", android: "in.org.npci.upiapp" },
  { name: "YONO SBI", android: "com.sbi.lotusintouch" },
  { name: "BHIM SBI Pay", android: "com.sbi.upi" },
  { name: "Amazon Pay", android: "in.amazon.mShop.android.shopping" },
  { name: "CRED", android: "com.dreamplug.androidapp", ios: "cred://upi/pay?" },
];

const PayApps = () => {
  const ua = typeof navigator !== "undefined" ? navigator.userAgent : "";
  const isIOS = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && "ontouchend" in document);
  const apps = PAY_APPS.filter((a) => (isIOS ? a.ios : a.android));
  const href = (a) =>
    isIOS ? a.ios + UPI_QUERY : `intent://pay?${UPI_QUERY}#Intent;scheme=upi;package=${a.android};end`;
  return (
    <div className="pay-apps">
      <p className="pay-label">Pay with</p>
      <ul>
        {apps.map((a) => (
          <li key={a.name}><a href={href(a)}>{a.name}</a></li>
        ))}
      </ul>
    </div>
  );
};

// All bank details as plain text, one per line, for pasting into a banking app
const asText = (value) =>
  Array.isArray(value)
    ? value.map((line) => line.replace(/,\s*$/, "")).join(", ")
    : value.replace(/\*$/, "");
const BANK_TEXT = BANK.map(({ label, value }) => `${label}: ${asText(value)}`).join("\n");

const CopyButton = ({ text, label, text_label = "Copy" }) => {
  const [copied, setCopied] = useState(false);
  if (typeof navigator === "undefined" || !navigator.clipboard) return null;
  const copy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };
  return (
    <button
      type="button"
      className={`copy-btn${copied ? " is-copied" : ""}`}
      onClick={copy}
      aria-label={`Copy ${label}`}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        {copied ? (
          <polyline points="20 6 9 17 4 12" />
        ) : (
          <>
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
          </>
        )}
      </svg>
      <span>{copied ? "Copied" : text_label}</span>
      <span className="visually-hidden" aria-live="polite">{copied ? `${label} copied` : ""}</span>
    </button>
  );
};

const Payments = () => {
  useEffect(() => {
    const previous = document.title;
    document.title = "Payment Information · Subhranil Sarkar";
    window.scrollTo(0, 0);
    return () => { document.title = previous; };
  }, []);

  return (
    <div className="payment-page">
      <Navbar />
      <main id="main" className="payments" aria-labelledby="payments-title">
        <header className="pay-hero">
          <p className="pay-eyebrow">Sitar and Us</p>
          <h1 className="pay-title" id="payments-title">Payment Information</h1>
          <div className="pay-rule" aria-hidden="true"><span /></div>
          <p className="pay-intro">International Bank transfer and UPI details for Sitar and Us.</p>
        </header>

        <div className="pay-grid">
          <section className="pay-card pay-card--upi" aria-labelledby="upi-title">
            <p className="pay-step">Scan &amp; pay</p>
            <h2 className="pay-heading" id="upi-title">UPI</h2>
            <figure className="qr-frame">
              <img
                src={`${process.env.PUBLIC_URL}/assets/images/upi-qr.png`}
                alt="SBI Scan & Pay QR code for Sitar and Us, UPI ID sitarandus@sbi"
                width="380"
                height="668"
              />
            </figure>
            <div className="upi-id">
              <span className="pay-label">UPI ID</span>
              <span className="pay-value">{UPI_ID}</span>
              <CopyButton text={UPI_ID} label="UPI ID" />
            </div>
            <PayApps />
          </section>

          <section className="pay-card pay-card--bank" aria-labelledby="bank-title">
            <p className="pay-step">Direct deposit</p>
            <div className="bank-head">
              <h2 className="pay-heading" id="bank-title">Bank transfer</h2>
              <CopyButton text={BANK_TEXT} label="banking details" text_label="Copy banking details" />
            </div>
            <dl className="pay-list">
              {BANK.map(({ label, value }) => (
                <div className="pay-row" key={label}>
                  <dt className="pay-label">{label}</dt>
                  <dd>
                    <span className={`pay-value${Array.isArray(value) ? " pay-address" : ""}`}>
                      {Array.isArray(value)
                        ? value.map((line, i) => <React.Fragment key={i}>{i > 0 && <br />}{line}</React.Fragment>)
                        : value}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Payments;
