/* Legal pages, carried over from the previous greenlaneai.com site (same URLs, same wording).
   English only: legal text is not machine-translated. */

export type LegalBlock = { h: string; sub?: boolean; p?: string[]; list?: string[]; contact?: boolean };
export type LegalDoc = { title: string; updated: string; blocks: LegalBlock[] };

export const LEGAL_SLUGS = ["privacy-policy", "terms-and-conditions", "gdpr-compliance"] as const;
export type LegalSlug = (typeof LEGAL_SLUGS)[number];

export const isLegalSlug = (s: string): s is LegalSlug => (LEGAL_SLUGS as readonly string[]).includes(s);

const COMPANY = ["Digi Mabble IT Solutions", "Avenue Eiffel 8, 1300 Wavre, Belgium", "Website: https://digimabbleai.com"];

export const LEGAL: Record<LegalSlug, LegalDoc> = {
  "privacy-policy": {
    title: "Privacy Policy",
    updated: "May 12, 2026",
    blocks: [
      {
        h: "Introduction",
        p: [
          "This Privacy Policy explains how Digi Mabble IT Solutions (“Company”, “We”, “Us”, “Our”) collects, uses, stores, and protects personal data when You use our website, services, software, and subscription-based solutions, including the GreenLane platform.",
          "We are committed to protecting Your privacy and processing personal data in compliance with the General Data Protection Regulation (GDPR) and applicable data protection laws, specifically tailored to the high standards required in the healthcare sector.",
        ],
      },
      {
        h: "Company Information (Data Controller)",
        p: [...COMPANY, "Digi Mabble IT Solutions acts as the Data Controller for personal data processed under this Privacy Policy."],
      },
      {
        h: "Scope of This Policy",
        p: ["This Privacy Policy applies to:"],
        list: [
          "Visitors of our website.",
          "Clients and prospects.",
          "Users of our GreenLane SaaS platforms and AI solutions.",
          "Subscribers to our digital services.",
          "Business partners and vendors.",
        ],
      },
      { h: "Personal Data We Collect" },
      {
        h: "Data You Provide Directly",
        sub: true,
        p: ["We may collect the following personal data when You interact with us:"],
        list: [
          "First and last name.",
          "Email address.",
          "Phone number.",
          "Company name and professional information.",
          "Billing and invoicing details.",
          "Account credentials (if applicable).",
          "Any information submitted via contact forms or contracts.",
        ],
      },
      {
        h: "Data Collected Automatically",
        sub: true,
        p: ["When You access our website or Services, we may automatically collect:"],
        list: [
          "IP address, Browser type, Device information, Operating system.",
          "Pages visited, usage data, and date/time of access.",
        ],
      },
      {
        h: "Payment Data",
        sub: true,
        p: [
          "Payments are processed by Paddle, acting as Merchant of Record. We do not store full payment details. Payment data is processed directly by Paddle in accordance with their own Privacy Policy.",
        ],
      },
      {
        h: "Purpose of Data Processing",
        p: ["We process personal data for the following purposes:"],
        list: [
          "To provide, operate, and maintain our GreenLane platform.",
          "To manage subscriptions, contracts, and Paddle payments.",
          "To deliver SaaS and AI-based healthcare solutions.",
          "To provide customer support and technical assistance.",
          "To comply with legal and regulatory obligations.",
          "To improve our Services and user experience.",
        ],
      },
      {
        h: "Legal Basis for Processing (GDPR)",
        list: [
          "Contractual necessity and Legal obligation.",
          "Legitimate interest (security, operations, service improvement).",
          "Consent, where required.",
        ],
      },
      {
        h: "Cookies & Tracking Technologies",
        p: [
          "We use cookies to ensure proper functioning, improve user experience, and analyze performance. You may manage cookies through browser settings.",
        ],
      },
      {
        h: "Data Sharing & Third Parties",
        p: [
          "We share data only when necessary with Paddle, EU-based hosting providers, and technical service providers. All third parties are GDPR-compliant.",
        ],
      },
      {
        h: "International Data Transfers",
        p: ["Data may be processed outside the EEA with appropriate safeguards like Standard Contractual Clauses (SCCs)."],
      },
      {
        h: "Data Retention & Security",
        p: [
          "We retain data only as long as necessary and implement technical measures like encryption and role-based access controls to protect your information.",
        ],
      },
      {
        h: "Your Rights (GDPR)",
        p: ["You have the right to access, rectify, erase, or restrict processing of your data. Requests can be made via our Contact Page."],
      },
      {
        h: "Additional Information",
        p: ["GreenLane services are B2B-focused and not intended for individuals under 16. We may update this policy at any time."],
      },
      { h: "Contact", contact: true, p: ["For any questions, please reach out through our Contact Page."] },
    ],
  },

  "terms-and-conditions": {
    title: "Terms & Conditions",
    updated: "May 12, 2026",
    blocks: [
      {
        h: "Company Information",
        p: [
          "These Terms and Conditions (“Terms”) govern the sale and use of services provided by:",
          ...COMPANY,
          "Email: info@digimabble.com",
          "The Company operates in Belgium and provides digital, SaaS and AI-based solutions to business clients, including the GreenLane platform.",
        ],
      },
      {
        h: "Scope of Services",
        p: ["Digi Mabble IT Solutions provides professional digital services through GreenLane, including:"],
        list: [
          "AI-powered agents (chatbots, voice agents, automation agents).",
          "SaaS tools and subscription-based software.",
          "Data analysis, automation and dashboards.",
          "Lead generation and business intelligence solutions.",
          "Custom IT, automation and AI consulting services.",
        ],
      },
      {
        h: "Eligibility & Business Use",
        p: [
          "The Services are intended exclusively for professionals and legal entities (B2B). By purchasing or using the Services, You confirm that You are acting on behalf of a company or as a self-employed professional with legal authority to bind your organization.",
        ],
      },
      {
        h: "Account Creation",
        p: [
          "Some Services require an account. You are responsible for information accuracy, maintaining credential confidentiality, and all activities occurring under your account.",
        ],
      },
      { h: "Pricing & Subscriptions" },
      {
        h: "Subscription Model",
        sub: true,
        p: [
          "Services are offered as recurring subscriptions (monthly or annual). Details are clearly displayed on our pricing page and checkout page powered by Paddle.",
        ],
      },
      {
        h: "Payments",
        sub: true,
        p: ["Payments are securely processed by Paddle, acting as Merchant of Record. Paddle handles billing, invoicing, and VAT where applicable."],
      },
      {
        h: "Commitment & Cancellation",
        sub: true,
        p: [
          "Subscriptions may include a minimum commitment period. Cancellation before the end of this period does not entitle You to a refund.",
          "You may cancel via the Paddle customer portal or by contacting support before the next billing cycle. Cancellation stops future charges but does not refund already paid periods.",
        ],
      },
      {
        h: "Refund Policy",
        p: ["Digital services and SaaS access are non-refundable once delivered or activated. Paddle’s refund rules apply where legally required."],
      },
      {
        h: "Service Availability & Limitations",
        p: [
          "We aim for high availability but do not guarantee uninterrupted access. Services may be temporarily unavailable due to maintenance, updates, or third-party outages.",
        ],
      },
      {
        h: "Acceptable Use",
        p: [
          "You agree not to misuse Services, attempt to reverse engineer software, or use Services for illegal activities. Violation may result in suspension without refund.",
        ],
      },
      {
        h: "Intellectual Property",
        p: [
          "All software, algorithms, and branding remain the exclusive property of Digi Mabble IT Solutions. No rights are transferred except the limited right to use the Services during an active subscription.",
        ],
      },
      {
        h: "Liability Limitation",
        p: [
          "To the maximum extent permitted by law, total liability shall not exceed the amount paid by the Client during the last 12 months. We are not liable for indirect or consequential damages.",
        ],
      },
      {
        h: "Governing Law & Jurisdiction",
        p: ["These Terms are governed by Belgian law. Any dispute shall fall under the exclusive jurisdiction of the courts of Belgium."],
      },
      { h: "Contact", contact: true, p: ["For any questions regarding these Terms, please reach out through our Contact Page."] },
    ],
  },

  "gdpr-compliance": {
    title: "GDPR Compliance",
    updated: "May 12, 2026",
    blocks: [
      {
        h: "Our Commitment to GDPR",
        p: [
          "GreenLane (operated by Digi Mabble IT Solutions) is fully committed to the General Data Protection Regulation (GDPR). As a platform serving the European healthcare sector, we recognize that patient data privacy is not just a legal requirement but a fundamental pillar of our service.",
        ],
      },
      {
        h: "Data Hosting & Sovereignty",
        p: [
          "To ensure maximum compliance and performance, all GreenLane production infrastructure is hosted on secure, enterprise-grade cloud servers located within the European Economic Area (EEA). We do not store or process patient-identifiable information on servers outside the EU without explicit contractual safeguards.",
        ],
      },
      {
        h: "Data Processing Roles",
        p: ["Under GDPR, GreenLane operates in two distinct capacities:"],
        list: [
          "Data Processor: When we handle patient information on behalf of our healthcare clients (the Data Controllers), we act as a Data Processor. We only process this data according to the explicit instructions provided in our Data Processing Agreement (DPA).",
          "Data Controller: For the administrative data of our clients (e.g., login credentials, billing info), GreenLane acts as a Data Controller.",
        ],
      },
      {
        h: "Technical & Organizational Measures",
        p: ["We implement state-of-the-art security measures to protect healthcare data:"],
        list: [
          "Encryption: Data is encrypted at rest (AES-256) and in transit (TLS 1.3).",
          "Access Control: We enforce strict role-based access management (RBAC). Only authorized personnel can access the minimum necessary data for service delivery.",
          "Audit Logging: All system activities related to data access are logged and monitored for security anomalies.",
          "Incident Response: We maintain a rigorous data breach notification protocol in compliance with Article 33 of the GDPR.",
        ],
      },
      {
        h: "Data Subject Rights",
        p: [
          "We facilitate our clients in honoring the rights of their data subjects (patients). This includes the right to access, rectify, port, and delete information. If a patient contacts GreenLane directly, we will forward the request to the relevant healthcare provider (Data Controller) without undue delay.",
        ],
      },
      {
        h: "Sub-processors",
        p: [
          "We only utilize GDPR-compliant sub-processors (such as Paddle for billing and AWS/Azure for EU-based hosting). A full list of our sub-processors is available to our clients upon request as part of the Data Processing Agreement.",
        ],
      },
      {
        h: "Contact",
        contact: true,
        p: [
          "For any GDPR-related inquiries or to request our Data Processing Agreement (DPA), please contact our Data Protection Officer through our Contact Page.",
        ],
      },
    ],
  },
};
