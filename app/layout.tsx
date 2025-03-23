import "@/app/ui/global.css"
// import "app/ui/global.css"
// import "./ui/global.css" // # this works also

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
