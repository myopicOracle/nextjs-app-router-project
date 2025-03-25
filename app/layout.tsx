import "@/app/ui/global.css" // # but this option best for Next.js
// import "app/ui/global.css"
// import "./ui/global.css" // # this works also
import { inter } from '@/app/ui/fonts';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
