import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

const LAST_UPDATED = 'December 20, 2026';

export default function PrivacyPolicy() {
  return (
    <Layout
      title="Privacy Policy"
      description="Privacy Policy for logicallymagic.com — a static website with no accounts, forms, cookies, analytics, or tracking."
    >
      <main>
        <section className="lm-hero" style={{minHeight: 'auto', padding: '72px 24px 32px'}}>
          <div className="lm-hero__inner">
            <p className="lm-hero__kicker">Legal</p>
            <h1 className="lm-hero__title" style={{fontSize: 'clamp(2rem, 4.5vw, 3rem)'}}>
              Privacy Policy
            </h1>
            <p className="lm-hero__lead">
              This website is static. It has no accounts, no forms, no cookies,
              no analytics, and no tracking.
            </p>
            <p className="lm-hero__kicker" style={{marginTop: 18, marginBottom: 0}}>
              Last updated: {LAST_UPDATED}
            </p>
          </div>
        </section>

        <section className="lm-section" style={{paddingTop: 24}}>
          <div className="container">
            <div className="row">
              <div className="col col--8 col--offset-2 lm-prose">
                <div className="lm-callout">
                  <p className="lm-callout__title">The short version</p>
                  <p>
                    logicallymagic.com is a <strong>static website</strong>. We do not
                    collect, store, sell, or share personal information about visitors.
                    There is nothing to sign up for and nothing to track you with.
                  </p>
                </div>

                <h2>1. Who this policy covers</h2>
                <p>
                  This Privacy Policy applies to <strong>logicallymagic.com</strong>{' '}
                  (including <code>www.logicallymagic.com</code>), the official website of
                  logically MAGIC Inc. (&ldquo;logically MAGIC&rdquo;, &ldquo;we&rdquo;,
                  &ldquo;us&rdquo;). It explains what happens — and, more importantly, what
                  does not happen — with information when you visit this website.
                </p>
                <p>
                  It does not cover the websites of our individual products (such as{' '}
                  <a href="https://sentin8.dev/" target="_blank" rel="noopener noreferrer">
                    sentin8.dev
                  </a>
                  ,{' '}
                  <a href="https://bank8.dev/" target="_blank" rel="noopener noreferrer">
                    bank8.dev
                  </a>
                  , and the other product sites we link to), each of which may have its own
                  terms and privacy practices. Nor does it cover any separate agreement you
                  enter into with logically MAGIC Inc. for products or services.
                </p>

                <h2>2. Information we do not collect</h2>
                <p>This website is a set of pre-built static files. When you browse it:</p>
                <ul>
                  <li>
                    <strong>No accounts or sign-up.</strong> There is no login, registration,
                    newsletter, or account area.
                  </li>
                  <li>
                    <strong>No forms.</strong> There are no contact forms or other data-entry
                    forms on this website.
                  </li>
                  <li>
                    <strong>No cookies.</strong> The website does not set first-party cookies,
                    and it does not run a cookie banner because there is nothing to consent to.
                  </li>
                  <li>
                    <strong>No analytics or tracking.</strong> We do not use Google Analytics,
                    heat-mapping, advertising pixels, session replay, or any other visitor
                    tracking tool.
                  </li>
                  <li>
                    <strong>No advertising.</strong> We serve no ads and share no visitor data
                    with advertisers or data brokers.
                  </li>
                  <li>
                    <strong>No local storage for profiling.</strong> We do not store visitor
                    profiles in your browser. (Your browser may cache static files — images,
                    scripts, stylesheets — to make the site load faster, which stays on your
                    device.)
                  </li>
                </ul>

                <h2>3. Information you send us directly</h2>
                <p>
                  If you choose to contact us — for example, by clicking a{' '}
                  <code>mailto:</code> link and sending an e-mail to{' '}
                  <a href="mailto:hello@logicallymagic.com">hello@logicallymagic.com</a>, or
                  by messaging us on a social network — you are sending that communication
                  voluntarily. We will receive whatever you include, such as your e-mail
                  address, name, company, and message.
                </p>
                <p>
                  We use that information only to respond to your inquiry and, where
                  relevant, to maintain a record of the business relationship. We do not
                  sell it, rent it, or add you to a marketing list without your consent.
                  We keep correspondence only for as long as needed to deal with the matter
                  and to meet any legal or accounting obligations.
                </p>

                <h2>4. Information collected by our hosting provider</h2>
                <p>
                  This website is hosted on <strong>GitHub Pages</strong>, a service operated
                  by GitHub, Inc. Like any web host, GitHub receives technical information
                  when it delivers a page — such as your IP address, browser type, the page
                  requested, and the date and time. This happens as part of serving the site
                  over the internet and is outside our control.
                </p>
                <p>
                  We do not receive or maintain access logs from the hosting provider for
                  analytics or marketing purposes. For details of how GitHub handles this
                  information, see the{' '}
                  <a
                    href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub Privacy Statement
                  </a>
                  .
                </p>

                <h2>5. Third-party requests and external links</h2>
                <p>
                  The website loads its typeface from a third party: the{' '}
                  <strong>Google Fonts</strong> service (<code>fonts.googleapis.com</code>),
                  operated by Google LLC. Requesting a web font means your browser sends a
                  request to that service, which technically includes your IP address and
                  browser information. See{' '}
                  <a
                    href="https://policies.google.com/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Google&rsquo;s Privacy Policy
                  </a>
                  . The website itself does not embed third-party analytics, adverts, or
                  tracking scripts.
                </p>
                <p>
                  Pages on this website link to external sites — our product websites,
                  GitHub, LinkedIn, X / Twitter, and the documentation of others. Clicking
                  those links takes you to a third-party site that applies its own privacy
                  policy; this policy does not apply there.
                </p>

                <h2>6. No sale or sharing of personal information</h2>
                <p>
                  Because we do not collect personal information from visitors through this
                  website, there is nothing to sell or share. In particular, we do not sell
                  or share personal information for cross-context behavioural advertising, and
                  we have no actual knowledge of selling or sharing such information about
                  anyone under 16 years of age.
                </p>

                <h2>7. Your rights</h2>
                <p>
                  Depending on where you live, privacy laws such as Canada&rsquo;s PIPEDA,
                  the GDPR in the European Union, and U.S. state privacy laws may give you
                  rights over personal information held about you — for example, the right to
                  access, correct, or delete it, or to object to its processing.
                </p>
                <p>
                  In practice, the only personal information we are likely to hold about a
                  visitor is correspondence you have voluntarily sent us. To exercise any
                  right in relation to that, e-mail{' '}
                  <a href="mailto:hello@logicallymagic.com">hello@logicallymagic.com</a> and
                  we will respond as required by applicable law.
                </p>

                <h2>8. Data security and retention</h2>
                <p>
                  This website holds no database and processes no transactions, so there is no
                  visitor data at rest for us to protect. E-mail correspondence is stored in
                  the e-mail systems of the logically MAGIC Inc. team with access limited to
                  those who need it, and is retained only as long as needed for the purpose it
                  was sent for, or as required by law.
                </p>

                <h2>9. Children</h2>
                <p>
                  This website is a general-audience business website and is not directed to
                  children. We do not knowingly collect personal information from children.
                </p>

                <h2>10. Changes to this policy</h2>
                <p>
                  We may update this Privacy Policy from time to time — for example, if the
                  website starts to make use of a service that involves data not described
                  above. The date at the top of this page shows when it was last revised.
                </p>

                <h2>11. Contact</h2>
                <p>Questions about this Privacy Policy can be sent to:</p>
                <p>
                  logically MAGIC Inc.
                  <br />
                  E-mail:{' '}
                  <a href="mailto:hello@logicallymagic.com">hello@logicallymagic.com</a>
                </p>
                <p>
                  Please also read our <Link to="/terms">Terms &amp; Conditions</Link>.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
