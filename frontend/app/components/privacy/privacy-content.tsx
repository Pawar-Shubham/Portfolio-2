export function PrivacyContent() {
  return (
    <section
      className="section privacy-content"
      style={{ paddingTop: "calc(64px + clamp(2rem, 4vw, 4rem))" }}
    >
      <div className="container" style={{ maxWidth: "800px" }}>
        <p className="eyebrow animate-in" style={{ marginBottom: "1rem" }}>
          Legal
        </p>
        <h1
          className="display display-md animate-in animate-delay-1"
          style={{ marginBottom: "0.5rem" }}
        >
          Privacy Policy
        </h1>
        <p className="body-sm animate-in animate-delay-2" style={{ color: "var(--color-muted)", marginBottom: "3rem" }}>
          Version 2026-10 &middot; Last updated October 2026
        </p>

        <h2>1. Controller &amp; Contact</h2>
        <p>
          Shubham Pawar (&quot;I&quot;, &quot;me&quot;) is the controller
          for personal data processed through this website.
          For privacy-related inquiries, contact me at{" "}
          <a
            href="mailto:pawar.shubham.live@gmail.com"
            style={{ color: "var(--color-blue)" }}
          >
            pawar.shubham.live@gmail.com
          </a>
          .
        </p>

        <h2>2. Data We Collect</h2>
        <p>When you submit the contact form, I collect:</p>
        <ul>
          <li>Name, email address, and company name (optional)</li>
          <li>Selected services, budget range, and timeline preferences</li>
          <li>Your message text</li>
          <li>Your consent to this privacy policy and its version number</li>
        </ul>
        <p>
          I do not use cookies for analytics or tracking. No third-party
          analytics scripts are loaded on this website.
        </p>

        <h2>3. Purpose &amp; Legal Basis</h2>
        <p>
          I process your data for the purpose of responding to your project
          inquiry and evaluating potential collaboration. The legal basis is
          your explicit consent (Art. 6(1)(a) GDPR), given by checking the
          consent box on the contact form.
        </p>

        <h2>4. Data Storage &amp; Retention</h2>
        <p>
          Submitted data is stored in a PocketBase database hosted on
          infrastructure I control. Data is retained for a maximum of 24
          months from the date of submission, after which it is permanently
          deleted. You may request earlier deletion at any time.
        </p>

        <h2>5. Data Sharing</h2>
        <p>
          I do not sell, rent, or share your personal data with third
          parties. Data may be accessed by hosting infrastructure providers
          as necessary for the operation of this website, under appropriate
          data processing agreements.
        </p>

        <h2>6. Your Rights</h2>
        <p>Under the GDPR, you have the right to:</p>
        <ul>
          <li>Access your personal data (Art. 15)</li>
          <li>Rectify inaccurate data (Art. 16)</li>
          <li>Request erasure (&quot;right to be forgotten&quot;, Art. 17)</li>
          <li>Restrict processing (Art. 18)</li>
          <li>Data portability (Art. 20)</li>
          <li>Object to processing (Art. 21)</li>
          <li>Withdraw consent at any time (Art. 7(3))</li>
        </ul>
        <p>
          To exercise any of these rights, email me at{" "}
          <a
            href="mailto:pawar.shubham.live@gmail.com"
            style={{ color: "var(--color-blue)" }}
          >
            pawar.shubham.live@gmail.com
          </a>
          . I will respond within 30 days.
        </p>

        <h2>7. Supervisory Authority</h2>
        <p>
          If you believe your data protection rights have been violated, you
          have the right to lodge a complaint with a data protection
          supervisory authority in your country of residence.
        </p>
      </div>
    </section>
  );
}
