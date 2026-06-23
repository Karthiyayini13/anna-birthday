import "./globals.css";

export const metadata = {
  title: "Happy Birthday Anne! 🎂",
  description: "A special birthday celebration for Anne!",
};

// ✅ Add type for children
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
