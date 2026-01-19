import "./globals.css";

export const metadata = {
  title: "Prakhar Mishra | Web & Blockchain Developer",
  description:
    "Software developer specializing in Web and Blockchain. Building scalable, production-ready applications.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white antialiased">{children}</body>
    </html>
  );
}
