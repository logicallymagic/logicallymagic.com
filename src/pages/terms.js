import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

const LAST_UPDATED = 'December 20, 2026';

export default function TermsAndConditions() {
  return (
    <Layout
      title="Terms & Conditions"
      description="Terms & Conditions for using logicallymagic.com — a static informational website operated by logically MAGIC Inc."
    >
      <main>
        <section className="lm-hero" style={{minHeight: 'auto', padding: '72px 24px 32px'}}>
          <div className="lm-hero__inner">
            <p className="lm-hero__kicker">Legal</p>
            <h1 className="lm-hero__title" style={{fontSize: 'clamp(2rem, 4.5vw, 3rem)'}}>
              Terms &amp; Conditions
            </h1>
            <p className="lm-hero__lead">
              The terms on which you may use this static, informational website.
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
                  <p className="lm-callout__title">Please read these terms</p>
                  <p>
                    By accessing or using <strong>logicallymagic.com</strong>, you agree to
                    be bound by these Terms &amp; Conditions. If you do not agree, please do
                    not use the website.
                  </p>
                </div>

                <h2>1. About this website</h2>
                <p>
                  This website is operated by <strong>logically MAGIC Inc.</strong>{' '}
                  (&ldquo;logically MAGIC&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;,
                  &ldquo;our&rdquo;). It is an informational website describing logically
                  MAGIC and its products and services. It is <strong>static</strong>: it hosts
                  no user accounts, transactions, or interactive services, and nothing on it
                  constitutes an offer capable of acceptance.
                </p>

                <h2>2. Informational purpose — no professional advice</h2>
                <p>
                  The content on this website — including articles, product descriptions,
                  architectural explanations, and blog posts — is provided for general
                  information only. It does not constitute legal, financial, tax, investment,
                  regulatory, or other professional advice, and must not be relied on as such.
                  You are responsible for obtaining your own advice before acting on anything
                  you read here.
                </p>
                <p>
                  Product descriptions on this website are summaries. Products and services
                  are governed exclusively by the written agreement into which you enter with
                  logically MAGIC Inc., not by anything on this website.
                </p>

                <h2>3. Accuracy of content</h2>
                <p>
                  We aim to keep the website accurate and up to date, but we make no
                  commitment that it is complete, current, or error-free. Technical standards,
                  regulations, products, and third-party specifications change; content may
                  become out of date. We may change, suspend, or remove any content at any
                  time without notice.
                </p>

                <h2>4. Intellectual property</h2>
                <p>
                  The website and its content — including text, layout, design, graphics,
                  logos, and code (but excluding third-party materials and links) — are owned
                  by or licensed to logically MAGIC Inc. and are protected by copyright and
                  other intellectual property laws. The names Sentin8, Bank8, Exchange8,
                  Trade8, Bill8, Email8, Hotel8, Wallet8, OpenFin8, Health8, Serv8, Chain8,
                  the PRIME suite names, and logically MAGIC are trademarks of logically
                  MAGIC Inc.
                </p>
                <p>
                  You may view, download, and print pages from this website for your own
                  personal or internal business reference. You may not otherwise reproduce,
                  republish, modify, distribute, scrape, or commercially exploit the content
                  without our prior written permission.
                </p>

                <h2>5. Links to other websites</h2>
                <p>
                  This website contains links to third-party websites and resources — our
                  product websites, GitHub repositories, LinkedIn, standards bodies, and
                  other sources. Those links are provided for convenience only. We
                  do not control those sites and are not responsible for their content,
                  availability, or practices. Their terms and privacy policies apply to your
                  use of them.
                </p>

                <h2>6. No warranties</h2>
                <p>
                  The website and its content are provided &ldquo;as is&rdquo; and &ldquo;as
                  available&rdquo;, without warranties of any kind, whether express or
                  implied — including any implied warranties of merchantability, fitness for
                  a particular purpose, non-infringement, or accuracy. We do not warrant that
                  the website will be uninterrupted, secure, or free of errors or harmful
                  components.
                </p>

                <h2>7. Limitation of liability</h2>
                <p>
                  To the maximum extent permitted by law, logically MAGIC Inc. and its
                  directors, officers, employees, and contractors will not be liable for any
                  indirect, incidental, special, consequential, or punitive damages, or for
                  any loss of profits, revenue, data, or business opportunity, arising out of
                  or in connection with your access to, use of, or reliance on this website or
                  its content, even if advised of the possibility of such damages.
                </p>

                <h2>8. Use of the website</h2>
                <p>
                  You agree not to misuse the website — including by attempting to gain
                  unauthorised access to any part of it or to its hosting infrastructure,
                  introducing malicious code, or interfering with its normal operation. The
                  website is provided for lawful purposes only.
                </p>

                <h2>9. Privacy</h2>
                <p>
                  Our handling of information is described in our{' '}
                  <Link to="/privacy">Privacy Policy</Link>, which forms part of these terms.
                  In short: this is a static website with no accounts, forms, cookies, or
                  tracking.
                </p>

                <h2>10. Changes to these terms</h2>
                <p>
                  We may update these Terms &amp; Conditions from time to time. The revised
                  version takes effect when posted on this page, and the date at the top shows
                  when it was last updated. Your continued use of the website after a change
                  means you accept the revised terms.
                </p>

                <h2>11. Governing law</h2>
                <p>
                  These terms are governed by the laws of the Province of Ontario and the
                  federal laws of Canada applicable therein, without regard to conflict of law
                  rules. The courts located in Ontario will have exclusive jurisdiction over
                  any dispute arising from these terms or your use of the website, except
                  where applicable consumer protection law requires otherwise.
                </p>

                <h2>12. Severability and entire agreement</h2>
                <p>
                  If any provision of these terms is found unenforceable, the remaining
                  provisions continue in full force. These terms, together with the Privacy
                  Policy, constitute the entire agreement between you and logically MAGIC Inc.
                  in relation to your use of this website, and do not modify any separate
                  agreement for products or services.
                </p>

                <h2>13. Contact</h2>
                <p>Questions about these Terms &amp; Conditions can be sent to:</p>
                <p>
                  logically MAGIC Inc.
                  <br />
                  E-mail:{' '}
                  <a href="mailto:hello@logicallymagic.com">hello@logicallymagic.com</a>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
