// Plain wrappers. Sections no longer rise into place one after another; the movement on the page
// lives in alive.module.css, where each piece means something.

type Tag = "div" | "section" | "li" | "ul" | "ol" | "article" | "header";

type Props = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: Tag;
};

export function Reveal({ children, className, as: Tag = "div" }: Props) {
  return <Tag className={className}>{children}</Tag>;
}

export function RevealGroup({ children, className, as: Tag = "div" }: Props) {
  return <Tag className={className}>{children}</Tag>;
}

export function RevealItem({ children, className, as: Tag = "div" }: Props) {
  return <Tag className={className}>{children}</Tag>;
}
