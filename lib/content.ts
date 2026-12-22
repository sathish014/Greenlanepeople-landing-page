export type IconRow = [icon: string, title: string, desc: string];

export const NAV = [
  { href: "#platform", label: "Platform" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#who", label: "Solutions" },
  { href: "#integrations", label: "Integrations", openTab: 4 },
  { href: "#trust", label: "Trust & Security" },
  { href: "#faq", label: "FAQ" },
];

export const CHANNELS: [string, string][] = [
  ["call", "AI Voice Reception"],
  ["chat", "WhatsApp"],
  ["sms", "SMS"],
  ["language", "Web chat"],
  ["calendar_month", "Appointment coordination"],
  ["notifications_active", "Patient engagement"],
  ["smart_toy", "AI agents"],
  ["account_tree", "Workflow automation"],
  ["sync_alt", "Healthcare integrations"],
  ["support_agent", "Human escalation"],
  ["insights", "Operational intelligence"],
];

export const CHALLENGES: IconRow[] = [
  ["phone_missed", "Call volume", "High volumes of patient calls and enquiries, with missed calls and delayed responses."],
  ["forum", "Fragmented communication", "Phone, messaging and email handled separately, with inconsistent follow-ups."],
  ["content_paste", "Repetitive admin", "Manual appointment coordination and repeated administrative work."],
  ["dns", "Disconnected systems", "Healthcare software and workflows that don't talk to each other, with limited operational visibility."],
];

// icon, label, left, top, rotation
export const BA_CHIPS: [string, string, string, string, number][] = [
  ["call", "Phone calls", "0%", "2%", -5],
  ["chat", "Messaging apps", "22%", "9%", 4],
  ["mail", "Email", "3%", "20%", 3],
  ["calendar_month", "Appointments", "21%", "28%", -4],
  ["dns", "Admin systems", "0%", "40%", -3],
  ["groups", "Internal teams", "23%", "48%", 5],
  ["inventory_2", "Healthcare software", "2%", "60%", 2],
  ["replay", "Follow-ups", "25%", "70%", -6],
];

export const WHO: IconRow[] = [
  ["domain", "Hospitals and healthcare groups", "Multi-department coordination."],
  ["local_hospital", "Multispecialty and specialist clinics", "Reception and follow-up workflows."],
  ["dentistry", "Independent practices and dental", "Appointments and reminders."],
  ["accessibility_new", "Physiotherapy and rehabilitation", "Recurring session coordination."],
  ["biotech", "Diagnostic and laboratory networks", "Booking and information requests."],
  ["lan", "Multi-location and private providers", "Consistent communication across sites."],
];

export const TRUST: IconRow[] = [
  ["record_voice_over", "AI transparency", "Patients are told at the start of a call or chat that they are speaking with an AI assistant, and can ask for a person at any time."],
  ["clinical_notes", "Operational scope", "GreenLane supports administrative workflows. It does not diagnose, triage or give clinical advice, and it is not a replacement for clinical judgement."],
  ["support_agent", "Human escalation", "Sensitive, urgent or unclear requests are routed to staff. Escalation rules are configured and tested with each customer."],
  ["admin_panel_settings", "Access control and audit", "Role-based access, configurable workflow permissions, and an audit trail of workflow activity."],
  ["shield_lock", "Data protection", "Data processing is governed by a data processing agreement. Retention and deletion periods are agreed per deployment."],
  ["verified", "Consent and channels", "Call recording notices, messaging opt-in and opt-out are configured for each market and channel."],
];

export const IMPL: IconRow[] = [
  ["search", "Discover", "Understand your organisation, systems, communication needs and challenges."],
  ["design_services", "Design", "Identify suitable workflows, integrations and automation opportunities."],
  ["tune", "Configure", "Configure the platform around your processes and requirements."],
  ["sync_alt", "Integrate", "Connect supported healthcare systems and communication channels."],
  ["fact_check", "Test and deploy", "Validate workflows, including escalation, with your team before production."],
  ["monitoring", "Monitor and optimise", "Review performance and feedback, then improve workflows."],
];

export const STEPS: IconRow[] = [
  ["hub", "Connect", "Receive patient interactions through voice, WhatsApp, SMS or web chat."],
  ["psychology", "Understand", "AI interprets the request, identifies intent and gathers relevant information."],
  ["rule", "Determine", "The platform applies configured business rules, permissions and workflow logic."],
  ["bolt", "Act", "AI agents start approved actions through supported workflows and integrations."],
  ["share", "Coordinate", "The right teams, systems and channels are connected."],
  ["support_agent", "Escalate and monitor", "Complex or sensitive requests go to human staff, and activity can be monitored."],
];

export const FAQ: [string, string][] = [
  ["What is GreenLane AI?", "An intelligent healthcare platform that connects patient communication, AI agents, workflow automation and supported healthcare system integrations."],
  ["Does GreenLane AI replace healthcare staff?", "No. It automates defined operational tasks. Human professionals remain responsible for clinical decisions and sensitive situations."],
  ["Will patients know they are talking to an AI?", "Yes. The assistant identifies itself as an AI at the start of each interaction and patients can ask for a person."],
  ["Which communication channels are supported?", "AI Voice Reception, WhatsApp, SMS and web chat."],
  ["Can GreenLane integrate with our existing systems?", "Specific compatibility depends on the system, available interfaces, permissions and integration scope. We confirm this during discovery."],
  ["Can workflows be customised?", "Yes, around your processes, requirements and supported systems."],
  ["Can GreenLane be used outside Europe?", "Yes, subject to local requirements and supported infrastructure."],
  ["Is patient information protected?", "Data protection and security requirements are addressed through technical, organisational and contractual arrangements, detailed during implementation and due diligence."],
  ["How long does implementation take?", "It depends on the number of workflows, integrations, configuration needs and testing scope."],
  ["How do we get started?", "Book a demonstration and we will discuss your requirements."],
];

export type ConvoStep =
  | ["me" | "ai", string]
  | ["chips", string[]]
  | ["card"];

export const CONVO: ConvoStep[] = [
  ["me", "Hello, I need to move my appointment on Thursday."],
  ["ai", "Of course. I'm an AI assistant for the clinic — you can ask for a person at any time. Can I confirm your date of birth?"],
  ["me", "12 March 1986"],
  ["ai", "Thank you. I can offer Friday at 10:30 or Monday at 14:15."],
  ["chips", ["Friday 10:30", "Monday 14:15"]],
  ["me", "Friday 10:30, please."],
  ["ai", "Done — you're booked for Friday at 10:30. A reminder will follow the day before."],
  ["card"],
];
