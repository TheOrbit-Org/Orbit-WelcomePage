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
  scope: "TheOrbit / website privacy principles",
  lastUpdated: "2 January 2027",
  sections: [
    { id: "scope", heading: "1. About TheOrbit and this policy", body: ["TheOrbit (theorbit.in) is the independent software studio and open-source organization behind theorbit.in and its products, including Orbit Finds, Rushes, and the upcoming OrbitDeck platform. These products are built to keep users in control of their own data.", "This policy explains the privacy principles of the TheOrbit website. Individual self-hosted installations and services may provide additional configuration details based on where you run them.", "For privacy questions or requests, email admin@theorbit.in with the subject “Privacy request”."] },
    { id: "data", heading: "2. Information we handle", body: ["The TheOrbit website does not provide account checkout or hidden tracking forms. The site code does not send your browsing activity to an external advertising service.", "If you choose a project inquiry or support link, it opens a message in your own email application. TheOrbit receives the details you choose to include only if you send that email. Please avoid sending passwords or private keys in ordinary email.", "The homepage stores a small sessionStorage value in your browser to remember that you dismissed the introduction. It stays in your browser session and is not sent to TheOrbit.", "Hosting, CDN, and security providers may log basic technical request details (such as IP address, timestamp, and requested path) strictly to serve pages and protect against abuse."] },
    { id: "use", heading: "3. How we use information", body: ["Messages you send are used to reply, scope requested builds, provide support, and keep the website reliable. TheOrbit does not sell personal information or build advertising profiles."] },
    { id: "sharing", heading: "4. Service providers and external sites", body: ["Links to GitHub or external sites take you to services outside TheOrbit’s control. Review their privacy policies before sharing information there."] },
    { id: "retention", heading: "5. Retention and security", body: ["We keep enquiry emails only for as long as reasonably needed to reply, manage active projects, or meet legal obligations."] },
    { id: "choices", heading: "6. Your choices and requests", body: ["You may email admin@theorbit.in to ask what details you sent us, request updates, or ask for deletion."] },
    { id: "children", heading: "7. Children", body: ["This website is not designed to collect personal information from children. Contact admin@theorbit.in if you believe a child sent us personal information."] },
    { id: "changes", heading: "8. Changes to this policy", body: ["We may update this policy when the website or its products evolve. The date above reflects the latest revision."] },
  ],
};

const terms: LegalDocument = {
  slug: "terms",
  title: "Terms of use",
  subtitle: "Ground rules for using the TheOrbit website.",
  scope: "TheOrbit website + open-source software + custom services",
  lastUpdated: "2 January 2027",
  sections: [
    { id: "agreement", heading: "1. Who we are and when these terms apply", body: ["TheOrbit (theorbit.in) builds open-source software products (Orbit Finds, Rushes, and the upcoming OrbitDeck platform) alongside custom software engineering services.", "These terms govern use of this informational website. Open-source repositories are governed by their stated OSI/FSF licenses, and custom client builds are governed by their mutually agreed project scope."] },
    { id: "site", heading: "2. Website information", body: ["This website describes TheOrbit’s open-source software and custom development services. Descriptions, examples, and documentation may evolve as products improve."] },
    { id: "conduct", heading: "3. Acceptable use", body: ["You may browse and share links to this website lawfully. You must not attempt unauthorized access, overload infrastructure, bypass security controls, or interfere with service availability."] },
    { id: "ownership", heading: "4. Ownership and open-source licenses", body: ["Open-source code published by TheOrbit remains licensed under the specific license included in each repository (such as Apache-2.0, MIT, or GNU AGPL-3.0). Website copy, branding, and trademarks remain owned by TheOrbit."] },
    { id: "third-party", heading: "5. External links", body: ["This site links to GitHub repositories and live product subdomains. External services operate under their own terms."] },
    { id: "availability", heading: "6. Availability", body: ["This website is provided on an as-available basis without warranties of uninterrupted operation, to the extent permitted by law."] },
    { id: "liability", heading: "7. Liability", body: ["To the extent permitted by applicable law, TheOrbit is not liable for indirect loss arising from ordinary browsing of this website."] },
    { id: "changes", heading: "8. Changes and contact", body: ["Questions about these terms can be sent to admin@theorbit.in."] },
  ],
};

const cookies: LegalDocument = {
  slug: "cookies",
  title: "Cookie & storage notice",
  subtitle: "A simple account of browser storage used by this website.",
  scope: "theorbit.in / browser storage",
  lastUpdated: "2 January 2027",
  sections: [
    { id: "use", heading: "1. What this site stores", body: ["The homepage uses browser sessionStorage (`orbit-intro-seen`) only to remember that the short opening animation finished. This website does not use advertising cookies or cross-site tracking pixels."] },
    { id: "providers", heading: "2. Hosting and security", body: ["Edge security layers delivering the site may process essential security cookies or request headers solely to stop automated attacks and keep pages fast."] },
    { id: "controls", heading: "3. Your controls", body: ["You can clear or block browser storage anytime in your browser settings without losing access to any page."] },
    { id: "contact", heading: "4. Contact", body: ["Questions: admin@theorbit.in."] },
  ],
};

const security: LegalDocument = {
  slug: "security",
  title: "Security & disclosures",
  subtitle: "How to report a security issue affecting TheOrbit.",
  scope: "TheOrbit websites and open-source software",
  lastUpdated: "2 January 2027",
  sections: [
    { id: "report", heading: "1. Report a vulnerability", body: ["If you find a security issue on theorbit.in, orbitfinds.theorbit.in, rushes.theorbit.in, or our repositories, email admin@theorbit.in with the subject “Security report” and clear reproduction steps."] },
    { id: "safe", heading: "2. Responsible testing", body: ["Please avoid accessing other users' data, running disruptive floods, or disclosing details publicly before we have had a chance to verify and ship a fix."] },
    { id: "response", heading: "3. What to expect", body: ["We review good-faith security reports promptly and coordinate fixes transparently."] },
    { id: "contact", heading: "4. Contact", body: ["Security reports: admin@theorbit.in."] },
  ],
};

export const LEGAL_DOCUMENTS: LegalDocument[] = [privacy, terms, cookies, security];

export function getLegalDoc(slug: string) {
  return LEGAL_DOCUMENTS.find((document) => document.slug === slug);
}
