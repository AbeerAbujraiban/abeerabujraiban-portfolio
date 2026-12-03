import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Design Portfolio",
  description:
    "Creative design portfolio of Abeer Abujraiban - branding, UI/UX, social media, event graphics, and illustration.",
};

export default function DesignLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
