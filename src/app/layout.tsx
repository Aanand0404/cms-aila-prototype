import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CMS redesign: three directions (sample data)",
  description: "Three CMS design directions on one shared AILA foundation. Front end only, sample data.",
};

const themeScript = `try{var t=localStorage.getItem('cms-theme');if(t)document.documentElement.dataset.theme=t;}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
