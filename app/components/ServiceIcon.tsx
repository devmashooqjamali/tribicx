import { Blocks, Bot, Boxes, Globe, Layers, Megaphone, PanelsTopLeft, PenTool, Server, ShoppingBag, Smartphone, Users, type LucideProps } from "lucide-react";

/* One icon per service, by the name used in the menu and on service pages */
const icons = {
  "Website Development": Globe,
  "Application Development": Smartphone,
  "SaaS Development": Layers,
  "CRM Solutions": Users,
  "ERP Systems": Boxes,
  "Internal Systems & AI Integration": Bot,
  "CMS Development": PanelsTopLeft,
  "Graphic Design & Brand Identity": PenTool,
  "Graphic Design & Social Media Marketing": PenTool,
  "DevOps Consulting": Server,
  "Social Media Marketing": Megaphone,
  "Ecommerce Development": ShoppingBag,
  "Blockchain Development": Blocks,
} as const;

export default function ServiceIcon({ name, ...props }: { name: string } & LucideProps) {
  const Icon = icons[name as keyof typeof icons] ?? Globe;
  return <Icon aria-hidden="true" {...props} />;
}
