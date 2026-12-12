import "./globals.css";

export const metadata = {
  title: "TaskFlow — Todo Application",
  description: "A simple, clean Todo application built with Next.js App Router.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
