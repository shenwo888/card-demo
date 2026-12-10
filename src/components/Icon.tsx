import { PenLine, Image as ImageIcon, Smartphone, Send, Eye, Rocket } from "lucide-react";

const iconMap = {
  pen: PenLine,
  image: ImageIcon,
  smartphone: Smartphone,
  send: Send,
  eye: Eye,
  rocket: Rocket,
};

interface IconProps {
  name: keyof typeof iconMap;
  className?: string;
}

export function Icon({ name, className }: IconProps) {
  const Cmp = iconMap[name];
  return <Cmp className={className} />;
}
