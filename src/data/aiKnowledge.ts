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
  design: services[1][1]
};
export const samplePrompts = ["Tell me about Zync Studio", "How does the n8n invoice workflow work?", "Show me the QR cafe project", "What projects has Dhruv built?", "What services does Dhruv offer?", "How can I contact Dhruv?"];
