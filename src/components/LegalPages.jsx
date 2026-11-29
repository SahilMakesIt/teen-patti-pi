import React from "react";

const SUPPORT_EMAIL = "netrapuls@gmail.com";

export default function LegalPages({ mode = "privacy", onBack }) {
  const isPrivacy = mode === "privacy";

  const sectionStyle = { marginTop: "20px" };
  const headingStyle = { margin: "0 0 8px", fontSize: "18px", color: "#fbbf24" };

  return (
    <div
      style={{
        maxWidth: "780px",
        margin: "24px auto",
        padding: "24px",
        borderRadius: "14px",
        background: "#121826",
        color: "#f3f4f6",
        lineHeight: 1.65,
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "12px",
          marginBottom: "20px",
        }}
      >
        <h1 style={{ margin: 0, fontSize: "24px" }}>
          {isPrivacy
            ? "Privacy Policy — Classic Teen Patti (Pi)"
            : "Terms of Service — Classic Teen Patti (Pi)"}
        </h1>
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            style={{
              padding: "8px 14px",
              borderRadius: "8px",
              border: "none",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            Back to Game
          </button>
        )}
      </div>

      <p style={{ color: "#9ca3af", marginTop: 0 }}>
        Last Updated: November 29, 2026
      </p>

      {isPrivacy ? (
        <>
          <p>
            Classic Teen Patti (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or
            &ldquo;the App&rdquo;) is a social card game built for the Pi
            Ecosystem and uses Firebase services (including Authentication,
            Firestore, and Realtime Database) to manage player sessions,
            gameplay state, virtual chip balances, table seats, and ad cooldown
            history.
          </p>

          <section style={sectionStyle}>
            <h2 style={headingStyle}>1. Information We Collect</h2>
            <ul>
              <li>
                <strong>Pi &amp; Session Profile Data:</strong> When authenticated
                via Pi SDK or session sign-in, we store your player identifier,
                Pi username/display name, and verification status to identify
                your account and table seat.
              </li>
              <li>
                <strong>Gameplay &amp; Economy Data:</strong> We store your
                in-game virtual chip balance, balance visibility setting (
                <code>hideBalance</code>), table activity, gift transfer logs,
                and rewarded ad timestamps (<code>adHistory</code>).
              </li>
              <li>
                <strong>Voice Chat Audio:</strong> Microphone access is requested
                only when you use Hold-to-Talk or Hands-Free voice chat at a
                table. Audio is transmitted live to connected table peers and is
                not permanently recorded or stored as audio files by the App.
              </li>
            </ul>
          </section>

          <section style={sectionStyle}>
            <h2 style={headingStyle}>2. How We Use Information</h2>
            <ul>
              <li>
                Authenticate players, maintain multiplayer table state, and
                persist virtual chip balances and preferences.
              </li>
              <li>
                Enforce turn timers, cooldowns, and anti-abuse checks across
                rooms, gifts, and ads.
              </li>
              <li>
                Support Pi Ecosystem features, Pi SDK interactions, and
                rewarded ad completions.
              </li>
            </ul>
          </section>

          <section style={sectionStyle}>
            <h2 style={headingStyle}>3. Data Security &amp; Retention</h2>
            <ul>
              <li>
                Data transmitted between your device, Firebase, and Pi services
                uses encrypted HTTPS/TLS connections, and database access rules
                restrict unauthorized reads and writes.
              </li>
              <li>
                Gameplay, gift, and anti-abuse logs are kept as long as needed
                to operate the service, prevent fraud or exploit abuse, and
                comply with applicable obligations. No internet service or
                storage system can guarantee absolute security.
              </li>
            </ul>
          </section>

          <section style={sectionStyle}>
            <h2 style={headingStyle}>
              4. User Choices, Deletion Requests &amp; Contact
            </h2>
            <p>
              You can toggle balance visibility, mute incoming voice chat, or
              revoke microphone permissions in your browser or Pi Browser at any
              time. For privacy questions or account/data deletion requests,
              contact us at{" "}
              <a href={`mailto:${SUPPORT_EMAIL}`} style={{ color: "#93c5fd" }}>
                {SUPPORT_EMAIL}
              </a>{" "}
              or through our official channels linked in the App.
            </p>
          </section>
        </>
      ) : (
        <>
          <section style={sectionStyle}>
            <h2 style={headingStyle}>1. Eligibility &amp; Virtual Play Chips</h2>
            <ul>
              <li>
                You must meet the minimum age required in your jurisdiction and
                follow Pi Network / Pi Browser guidelines to use the App.
              </li>
              <li>
                All chips, balances, and gifts inside Classic Teen Patti are
                strictly virtual, free-to-play or Pi-Ecosystem entertainment
                tokens. Play Chips have zero real-world monetary value and
                cannot be cashed out, withdrawn, sold, or redeemed for fiat
                currency, Pi, or external rewards.
              </li>
            </ul>
          </section>

          <section style={sectionStyle}>
            <h2 style={headingStyle}>
              2. Fair Play, Turn Timer &amp; Voice Chat
            </h2>
            <ul>
              <li>
                Active turns enforce a 30-second action timer
                (chaal/blind/show); inactive turns may auto-pack to keep tables
                moving.
              </li>
              <li>
                Rewarded ads are subject to cooldown and daily usage limits (1
                ad every 5 minutes, up to 7 ads per 24 hours).
              </li>
              <li>
                Players may toggle balance visibility on tables, use
                Hold-to-Talk or Hands-Free mic chat, or mute incoming table
                voice at any time.
              </li>
            </ul>
          </section>

          <section style={sectionStyle}>
            <h2 style={headingStyle}>3. Prohibited Conduct &amp; Enforcement</h2>
            <p>
              Abusing bugs, tampering with client requests or network states,
              automating actions, bypassing cooldowns or limits, harassing other
              players in voice chat, or attempting off-platform trading of
              virtual chips is prohibited. We reserve the right to void unfair
              rounds, adjust or reset balances obtained through abuse, and
              restrict or suspend offending accounts.
            </p>
          </section>

          <section style={sectionStyle}>
            <h2 style={headingStyle}>4. Changes to Terms &amp; Contact</h2>
            <p>
              We may update these Terms from time to time as features evolve;
              continuing to play after changes take effect means you accept the
              updated Terms. For support or questions, contact{" "}
              <a href={`mailto:${SUPPORT_EMAIL}`} style={{ color: "#93c5fd" }}>
                {SUPPORT_EMAIL}
              </a>{" "}
              or reach out via the official channels linked in the App.
            </p>
          </section>
        </>
      )}
    </div>
  );
}
