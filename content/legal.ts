type LegalSection = { id: string; heading: string; body: string[] };
type LegalDocument = {
  slug: string;
  title: string;
  subtitle: string;
  scope: string;
  lastUpdated: string;
  sections: LegalSection[];
};

const privacy: LegalDocument = {
  slug: "privacy",
  title: "Privacy policy",
  subtitle: "What this website handles, and what it does not.",
  scope: "TheOrbit / company-wide privacy principles",
  lastUpdated: "24 December 2026",
  sections: [
    { id: "scope", heading: "1. About TheOrbit and this policy", body: ["TheOrbit (theorbit.in) is the independent software company behind theorbit.in and its products, including Orbit Finds, Rushes, Observability, and Cloud. These are separate products built for different needs; they are not one combined service.", "This policy explains the common privacy approach and the operation of the TheOrbit website. A product may provide an additional privacy notice describing information needed to deliver that product. Read that notice when using the product; it supplements this policy for that product’s specific data practices.", "For privacy questions or requests, email admin@theorbit.in with the subject “Privacy request”."] },
    { id: "data", heading: "2. Information we handle", body: ["The TheOrbit website does not provide account registration, checkout, or an on-site contact form. The site code does not send the contents of your browsing activity to a TheOrbit analytics or advertising service.", "If you choose a support or contact link, it opens a message in your own email application. TheOrbit receives the message and the details you choose to include only if you send it. Please do not include passwords, payment details, or other sensitive information in an ordinary email.", "The homepage stores a small sessionStorage value in your browser to remember that you dismissed the introduction. It is limited to that browser session and is not sent to TheOrbit. The website does not intentionally set advertising or analytics cookies.", "Hosting, content-delivery, and security providers may process technical request data—such as an IP address, browser details, requested page, and request time—in server or security logs. The exact fields and retention depend on the deployed provider and configuration. A product’s own privacy notice explains any additional information that product handles."] },
    { id: "use", heading: "3. How we use information", body: ["Messages you send are used to reply, provide requested support, protect the website, and improve TheOrbit’s products. Technical logs may be used by service providers to deliver the site, diagnose faults, prevent abuse, and meet legal obligations.", "TheOrbit does not sell personal information or use the website to build advertising profiles. If a product’s data use differs, its product-specific notice will explain that use."] },
    { id: "sharing", heading: "4. Service providers and external sites", body: ["TheOrbit may use hosting and security providers to operate its website and products. They process information only as needed to provide their services or meet legal requirements. Their own notices describe any independent processing they perform.", "Links to GitHub or other third-party sites take you to services outside TheOrbit’s control. Review their privacy notices before sharing information with them."] },
    { id: "retention", heading: "5. Retention and security", body: ["We keep an email for as long as reasonably needed to respond, maintain relevant support records, resolve disputes, or meet legal obligations. Hosting and security logs are retained according to the deployed provider’s configuration and are not controlled by this page.", "We use reasonable care to limit access to messages and to maintain the website. No website or email transmission can be guaranteed completely secure. Please avoid sending sensitive data by email."] },
    { id: "choices", heading: "6. Your choices and requests", body: ["You can choose not to send us a message. You can clear the homepage-intro session value by ending the browser session or clearing site data in your browser.", "You may email admin@theorbit.in to ask what personal information you sent us, request correction or deletion, or raise a privacy concern. We will respond and handle the request under applicable law. We may need to retain limited information where the law requires it or where it is needed to resolve a dispute."] },
    { id: "children", heading: "7. Children", body: ["This informational website is not designed to collect personal information from children. If you believe a child has sent us personal information, contact admin@theorbit.in so we can review and address it."] },
    { id: "changes", heading: "8. Changes to this policy", body: ["We may update this policy when the website, its providers, or applicable requirements change. The date at the top of this page shows the latest revision. Material changes will be reflected here."] },
  ],
};

const terms: LegalDocument = {
  slug: "terms",
  title: "Terms of use",
  subtitle: "Ground rules for using the TheOrbit website.",
  scope: "TheOrbit website + standalone products",
  lastUpdated: "24 December 2026",
  sections: [
    { id: "agreement", heading: "1. Who we are and when these terms apply", body: ["TheOrbit (theorbit.in) is the independent software company behind theorbit.in and its products, including Orbit Finds, Rushes, Observability, and Cloud. These products are independently focused and are not one bundled or interdependent service.", "These terms govern use of the TheOrbit website. Each product may also have product-specific terms, notices, or agreements. Those additional terms govern product-specific features and transactions; if they conflict with these website terms, the product-specific terms control for that product. If you do not agree to these website terms, do not use the website."] },
    { id: "site", heading: "2. Website and product information", body: ["The website provides general information about TheOrbit and its products. Product descriptions, availability, features, and development status can change. Check the relevant product’s own website and documentation for current details.", "Unless a product-specific agreement says otherwise, this website does not create a product account, subscription, or purchase. A product’s own terms govern the service it provides."] },
    { id: "conduct", heading: "3. Acceptable use", body: ["You may browse and share links to the site for lawful purposes. You must not attempt to gain unauthorised access to the site or its infrastructure; disrupt, overload, or interfere with it; introduce malicious code; scrape or copy content at a scale that harms the service; impersonate another person; or use the site in a way that violates another person’s rights or applicable law.", "We may restrict access when reasonably necessary to protect the site, its visitors, or its providers, or to comply with law."] },
    { id: "ownership", heading: "4. TheOrbit ownership and intellectual property", body: ["As between you and TheOrbit, TheOrbit owns or controls the TheOrbit brand and its products—including Orbit Finds, Rushes, Observability, and Cloud—and the associated names, logos, software, interfaces, designs, documentation, and website content, except for third-party materials identified as belonging to others. All rights not expressly granted remain with TheOrbit or its licensors.", "You may access the website and use its public information for personal, lawful purposes. You may link to public pages and quote short portions with attribution where permitted by law. You may not copy, modify, distribute, sell, or commercially exploit TheOrbit’s software, branding, or substantial content without TheOrbit’s written permission. Third-party software, services, and marks remain owned by their respective providers."] },
    { id: "third-party", heading: "5. Standalone products and external links", body: ["TheOrbit’s products are separate services. Access to one product does not include, require, or guarantee access to another. Each product may publish its own service terms, privacy notice, acceptable-use rules, and support details.", "The website may also link to third-party services TheOrbit does not own or control. Their own terms and privacy notices apply, and TheOrbit is not responsible for their content or practices."] },
    { id: "availability", heading: "6. Availability and warranties", body: ["We work to keep the website useful and available, but it may change, be interrupted, or contain errors. To the extent permitted by applicable law, the site is provided as available, without a promise that it will always be uninterrupted, error-free, or suitable for a particular purpose.", "Nothing in these terms removes a consumer right or other protection that cannot lawfully be excluded."] },
    { id: "liability", heading: "7. Liability", body: ["To the extent permitted by applicable law, TheOrbit is not responsible for indirect or consequential loss arising from ordinary use of this informational website, or for third-party sites and services outside its control. This section does not exclude liability that applicable law does not allow to be excluded, including liability for fraud or deliberate wrongdoing."] },
    { id: "changes", heading: "8. Changes and contact", body: ["We may update the website or these terms as TheOrbit’s products develop. The date at the top of this page shows the latest revision. Updated terms apply to future use to the extent permitted by law.", "For legal notices about this website, contact admin@theorbit.in. These terms operate subject to applicable law."] },
  ],
};

const cookies: LegalDocument = {
  slug: "cookies",
  title: "Cookie & storage notice",
  subtitle: "A simple account of browser storage used by this website.",
  scope: "theorbit.in / browser storage",
  lastUpdated: "24 December 2026",
  sections: [
    { id: "use", heading: "1. What this site stores", body: ["The homepage uses the browser’s sessionStorage to remember that its introductory animation was dismissed. The value is named orbit-intro-seen, stays in your browser, and is cleared when the browser session ends. It is not sent to TheOrbit’s servers.", "The site code does not intentionally use advertising cookies, analytics cookies, or cross-site tracking pixels."] },
    { id: "providers", heading: "2. Hosting and essential technologies", body: ["The hosting or security provider serving this website may use its own strictly necessary technologies to deliver pages, protect the service, or balance traffic. The exact technologies depend on the live hosting configuration; check the provider’s notice for details.", "External sites linked from TheOrbit may set their own cookies or use other storage after you visit them. Their notices and choices apply there."] },
    { id: "controls", heading: "3. Your controls", body: ["You can clear site data or block storage using your browser settings. Blocking sessionStorage may cause the homepage introduction to appear again or affect that small preference; the informational pages remain available."] },
    { id: "contact", heading: "4. Contact", body: ["For questions about browser storage on this website, email admin@theorbit.in."] },
  ],
};

const security: LegalDocument = {
  slug: "security",
  title: "Security & disclosures",
  subtitle: "How to report a security issue affecting this website.",
  scope: "TheOrbit-operated websites and products",
  lastUpdated: "24 December 2026",
  sections: [
    { id: "report", heading: "1. Report a vulnerability", body: ["If you believe you have found a security issue in the TheOrbit website or a TheOrbit-operated product, email admin@theorbit.in with the subject “Security report”. Include the affected service, potential impact, and clear steps to reproduce it. A minimal proof of concept is welcome when it does not access real user data or disrupt a service."] },
    { id: "safe", heading: "2. Responsible testing", body: ["Test only TheOrbit-operated systems and only as far as needed to verify the issue. Do not access, change, or delete other people’s data; interrupt a service; use social engineering; or publicly disclose a vulnerability before TheOrbit has had a reasonable opportunity to investigate and address it.", "This policy does not authorize testing third-party products, infrastructure, or services. Obtain permission from their operators before testing them."] },
    { id: "response", heading: "3. What to expect", body: ["We will review good-faith reports and may ask for more information. We will try to acknowledge a report and coordinate a reasonable fix or disclosure timeline, but response time and remediation cannot be guaranteed. TheOrbit does not currently operate a bug bounty program."] },
    { id: "contact", heading: "4. Contact", body: ["Security reports: admin@theorbit.in. Please do not email passwords, private keys, or unrelated personal information."] },
  ],
};

export const LEGAL_DOCUMENTS: LegalDocument[] = [privacy, terms, cookies, security];

export function getLegalDoc(slug: string) {
  return LEGAL_DOCUMENTS.find((document) => document.slug === slug);
}
