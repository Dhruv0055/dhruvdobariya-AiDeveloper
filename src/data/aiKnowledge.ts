import { projects, services, stack } from "../portfolio";
const summary = (slug:string) => {
  const p = projects.find(item=>item.slug===slug);
  return p ? p.title+" ("+p.status+"). "+p.overview+" "+(p.liveUrl || "") : "";
};
export const aiResponses: Record<string,string> = {
  skills: stack.join(", "),
  projects: projects.map(p=>p.title+" ("+p.status+")").join(", "),
  services: services.map(s=>s[0]).join(", "),
  zync: summary("zync-studio"),
  invoice: summary("ai-invoice-processing-lab"),
  cafe: summary("qr-cafe-dine-management"),
  jivani: summary("jivani-skin-clinic"),
  ryqon: summary("ryqon-digitals"),
  praval: summary("praval-jewels"),
  mahadev: summary("mahadev-fitness-gym"),
  contact: "Email dhruvdobariya005@gmail.com or message Dhruv on WhatsApp at +91 8160925636.",
  availability: "Contact Dhruv on WhatsApp at +91 8160925636 to discuss timing.",
  design: services[1][1],
  automation: "Dhruv connects forms, CRMs, spreadsheets, email and WhatsApp with n8n, Make, Zapier and custom APIs. Examples include lead capture, clinic appointment follow-ups and invoice reconciliation.",
  chatbot: services[3][1]+" Assistants can qualify enquiries and hand conversations to a person.",
  software: services[5][1],
  seo: services[4][1],
  branding: services[6][1],
  support: services[7][1],
  review: "Send your website URL to Dhruv for a free review of mobile usability, the steps to make an enquiry and one priority improvement for follow-up. Email dhruvdobariya005@gmail.com.",
  price: "Pricing depends on the number of pages, design work and integrations. Share your goals with Dhruv for an itemised proposal.",
  timing: "Timing depends on project complexity and feedback. Dhruv agrees on milestones with you before work begins."
};
export const samplePrompts = ["What does a free website review cover?", "How does the n8n invoice workflow work?", "Show me the QR cafe project", "What projects has Dhruv built?", "What services does Dhruv offer?", "How can I contact Dhruv?"];
