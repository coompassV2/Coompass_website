import { Header } from "@/components/home/Header";
import { Card, CardContent } from "@/components/ui/card";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="bg-gray-900">
        <Header variant="light" />
      </div>

      <main className="flex-1 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 py-24">
          <div className="mb-6 mt-16">
            <h1 className="text-2xl font-bold mb-3">Privacy Policy</h1>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-3 inline-block">
              <p className="text-sm text-gray-600">Last Updated: December 23, 2026</p>
            </div>
          </div>

          <Card>
            <CardContent className="p-8 prose prose-gray max-w-none">
              <h2 className="text-xl font-semibold">1. Who we are</h2>
              <p>
                This Privacy Policy explains how personal data is handled when you visit the public website{" "}
                <a href="https://coompass.org" className="text-blue-600 hover:underline">
                  https://coompass.org
                </a>
                . Coompass is operated by Broadpath Lda., NIF 518268225, registered office at Rua Guilhermina Suggia, Cascais, Portugal.
              </p>
              <p>
                Contact:{" "}
                <a href="mailto:hello@coompass.org" className="text-blue-600 hover:underline">
                  hello@coompass.org
                </a>
                .
              </p>
              <p>
                The public marketing website is separate from the authenticated Coompass platform. This page describes the public website. Platform account processing, where applicable, is summarised separately below.
              </p>

              <h2 className="text-xl font-semibold mt-8">2. Public website: what we process</h2>
              <p>When you browse coompass.org, the following may be processed:</p>
              <ul>
                <li>Technical data needed to deliver the website, such as IP address, browser type, requested URL and timestamps, processed by the hosting provider.</li>
                <li>A random consent identifier, your analytics consent choice, the time of that choice and the consent policy version, stored in this browser and on a private Coompass record.</li>
                <li>If you accept analytics, usage data collected through Google Analytics 4, as described below.</li>
                <li>If you accept analytics and click a demo or Tally contact link, a short-lived first-party marker used only to recognise a later return to a thank-you page.</li>
                <li>If you contact us by email, the information you choose to send.</li>
              </ul>
              <p>
                The public website does not ask you to create an account and does not collect platform profile, volunteer or donation data.
              </p>

              <h2 className="text-xl font-semibold mt-8">3. Purposes and legal bases</h2>
              <ul>
                <li>
                  Delivering and securing the public website, including technical request data processed by the hosting provider. Legal basis: legitimate interests in operating a secure public website, and providing the website you request.
                </li>
                <li>
                  Remembering language preference and display preference in this browser, and a random consent identifier, your analytics choice, timestamp and consent policy version. Legal basis: providing the website functions you use, and keeping a record of the analytics choice you made.
                </li>
                <li>
                  Optional website analytics with Google Analytics 4, including a short-lived first-party marker after a demo or Tally contact click. Legal basis: your prior consent. Storage of analytics cookies, the conversion marker and the related measurement take place only after you accept. You may refuse or withdraw consent without losing access to the website.
                </li>
                <li>
                  Responding to messages you send to hello@coompass.org. Legal basis: taking steps at your request before any contract, and our legitimate interest in answering enquiries.
                </li>
              </ul>

              <h2 className="text-xl font-semibold mt-8">4. Cookies, local storage and retention</h2>
              <p>The public website uses the following storage:</p>
              <ul>
                <li>
                  <strong>coompass_consent_v2</strong> in local storage. Stores a random consent identifier, whether analytics was accepted or rejected, the time of that choice, the consent policy version, a short history of later changes, and whether the choice was recorded on the server. The record does not include your name, email address, IP address or a browser fingerprint. A stored choice is used for up to six months. After that, or after a material change to this consent policy, the website asks for a fresh choice. This six-month renewal is an internal Coompass policy. The browser record remains until you change the choice, it is replaced after renewal, or you clear browser storage.
                </li>
                <li>
                  <strong>theme</strong> in local storage. Stores the light or dark display preference. It remains until you change it or clear browser storage.
                </li>
                <li>
                  <strong>i18nextLng</strong> in local storage. Stores the language preference if a language choice is saved. It remains until you change it or clear browser storage.
                </li>
                <li>
                  <strong>coompass-guide-bookmarks</strong> and <strong>currentGuide</strong> in local storage, if you use Help Center bookmarks or open a guide. They remain until you change them or clear browser storage.
                </li>
                <li>
                  <strong>_ga</strong> and <strong>_ga_&lt;container-id&gt;</strong> cookies, set only if you accept analytics. Google documents a default lifetime of up to 2 years, subject to browser limits. These cookies distinguish browsers and sessions for Google Analytics 4.
                </li>
                <li>
                  <strong>coompass_conversion_marker_v1</strong> in local storage, set only if you accept analytics and then click a demo booking or Tally contact link. It stores whether the click was for a demo or a contact form, and the time of that click. It does not store names, email addresses, booking identifiers or form answers. It expires after 30 minutes, is removed after a matching thank-you page is measured, and is removed if you reject or withdraw analytics.
                </li>
              </ul>
              <p>
                The controller has confirmed that Google Analytics 4 user-level and event-level data for this website is retained for 2 months, and that reset of that retention period on new user activity is off.
              </p>
              <p>
                The controller has also confirmed that Google Signals is off, advertising personalization is disabled, user-provided data collection is off, granular location and device data collection is off, optional data sharing is off, Enhanced Measurement is off, email redaction is on, and URL-parameter redaction is on.
              </p>

              <h2 className="text-xl font-semibold mt-8">5. Google Analytics 4</h2>
              <p>
                Google Analytics 4 measurement on the public website stays off until you choose Accept analytics and that acceptance has been successfully recorded. Before that recording, and if you reject or withdraw consent, the website does not load Google Analytics scripts, does not set Google Analytics cookies and does not send analytics requests.
              </p>
              <p>
                If you accept, the website sends its own measurement events for visits and commercial actions such as demo-request clicks, contact clicks, pricing views, customer story views and blog article views. After a matching thank-you page visit, it may also send demo_booking_complete or contact_form_complete. These completion events are redirect-based signals, not independently verified bookings or form submissions. They are sent only if analytics consent is recorded and the short-lived marker from the corresponding outbound click is still present. Direct visits to a thank-you page without that marker are not counted as completions, and a refresh does not send the completion event again. These events do not depend on Google Analytics Enhanced Measurement. The website sends page path, page type, campaign parameters such as UTM values, and non-personal event details such as CTA location. Page URLs, referrers and outbound destinations are reduced before sending: query values other than campaign parameters are removed, and campaign values that look like email addresses are omitted. Form contents, names, email addresses, booking identifiers and other contact details are not included in the events created by the website.
              </p>
              <p>
                After consent, Google Analytics may still receive technical information needed to process an event, such as browser type and approximate country or region derived from IP address. Google states that it does not log or store IP addresses from EU users in Google Analytics.
              </p>
              <p>
                You can reject analytics in the cookie banner, or change your choice later through Cookie settings in the footer, when the consent banner is shown. Withdrawal stops further analytics collection from this browser and removes the Google Analytics cookies that the website can delete. Withdrawal and later changes are also written to the private consent record. The consent record contains a random identifier generated in this browser, the choice, the server timestamp, the consent policy version and a short history of later changes. It does not include names, email addresses, IP addresses, user agents or browser fingerprints. The hosting provider may still process technical request data, such as an IP address, to deliver the website; that technical data is not stored in the consent record. The private record is retained for 24 months after the last recorded choice or withdrawal, and is then deleted automatically. You can ask us to retrieve or delete a record by contacting hello@coompass.org and providing the consent identifier stored in this browser.
              </p>

              <h2 className="text-xl font-semibold mt-8">6. Recipients and external services</h2>
              <ul>
                <li>
                  <strong>Vercel</strong> hosts the public website, approved first-party media files used on the site, and the private store used for analytics consent records.
                </li>
                <li>
                  <strong>Google</strong> provides Google Analytics 4 if you accept analytics. Google states that it acts as a processor for Google Analytics under its Ads Data Processing Terms. The controller has confirmed that those Google Data Processing Terms were accepted on 14 February 2024.
                </li>
                <li>
                  <strong>Cal.com</strong> is used for demo bookings. A click on coompass.org opens Cal.com. Completing a booking happens on Cal.com, under that service’s own terms. After a successful booking, Cal.com may redirect the browser to a Coompass thank-you page.
                </li>
                <li>
                  <strong>Tally</strong> is used for some contact forms. A click on coompass.org opens Tally. Completing a form happens on Tally, under that service’s own terms. After a successful submission, Tally may redirect the browser to a Coompass thank-you page.
                </li>
              </ul>
              <p>
                A click from coompass.org is not the same as a confirmed booking or a completed form. The public website does not embed Cal.com, Tally, YouTube or similar third-party widgets.
              </p>

              <h2 className="text-xl font-semibold mt-8">7. International transfers</h2>
              <p>
                Some providers named above may process data outside Portugal or the European Economic Area. Google publishes transfer information for Analytics, including the EU-U.S. Data Privacy Framework and Standard Contractual Clauses where applicable. The controller has confirmed acceptance of Google’s Data Processing Terms. The transfer arrangements that apply to Vercel, Cal.com and Tally for this website still depend on the contracts accepted by the controller.
              </p>

              <h2 className="text-xl font-semibold mt-8">8. Authenticated Coompass platform</h2>
              <p>
                If you register for or use the authenticated Coompass platform, additional data may be processed, including account identifiers, profile information, participation data and communications inside the platform. That processing is not carried out by the public marketing pages described above.
              </p>
              <p>Platform data may include:</p>
              <ul>
                <li>Personal identifiers (name, email address, phone number)</li>
                <li>Profile information (professional background, skills, interests)</li>
                <li>Transaction information when you make donations or utilize services</li>
                <li>Communications with us and other users through the platform</li>
              </ul>
              <p>Platform data may be used to:</p>
              <ul>
                <li>Provide, maintain, and improve the platform</li>
                <li>Match volunteers with appropriate opportunities</li>
                <li>Process transactions and send related information</li>
                <li>Send administrative messages, updates, and security alerts</li>
                <li>Respond to comments, questions, and requests</li>
                <li>Detect, investigate, and prevent fraudulent transactions and other illegal activities</li>
              </ul>
              <p>
                Platform information may be shared with nonprofits and companies when you express interest in volunteering or partnerships, with service providers, professional advisors, and authorities when required by law. Detailed platform retention periods and transfer safeguards require separate confirmation.
              </p>

              <h2 className="text-xl font-semibold mt-8">9. Your rights</h2>
              <p>Under the GDPR, where applicable, you may request:</p>
              <ul>
                <li>Access to your personal data</li>
                <li>Correction of inaccurate data</li>
                <li>Deletion of your data</li>
                <li>Restriction of processing</li>
                <li>Objection to processing</li>
                <li>Data portability</li>
                <li>Withdrawal of consent at any time, without affecting the lawfulness of processing based on consent before withdrawal</li>
              </ul>
              <p>
                For a consent record, we may need the random consent identifier stored in this browser in order to find the matching private record. To exercise these rights, contact{" "}
                <a href="mailto:hello@coompass.org" className="text-blue-600 hover:underline">
                  hello@coompass.org
                </a>
                . You also have the right to lodge a complaint with the Portuguese supervisory authority, Comissão Nacional de Proteção de Dados (CNPD),{" "}
                <a href="https://www.cnpd.pt" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">
                  www.cnpd.pt
                </a>
                .
              </p>

              <h2 className="text-xl font-semibold mt-8">10. Security and changes</h2>
              <p>
                We implement security measures appropriate to the public website. No method of transmission over the Internet is 100% secure. We may update this Privacy Policy by posting a new version on this page and updating the “Last Updated” date.
              </p>

              <h2 className="text-xl font-semibold mt-8">11. Contact</h2>
              <p>Broadpath Lda.</p>
              <p>NIF: 518268225</p>
              <p>Registered office: Rua Guilhermina Suggia, Cascais</p>
              <p>
                Email:{" "}
                <a href="mailto:hello@coompass.org" className="text-blue-600 hover:underline">
                  hello@coompass.org
                </a>
              </p>

              <p className="mt-8 text-sm text-gray-500">Last Updated: December 23, 2026</p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
