import "./globals.css";

export const metadata = {
  title: "Thinking in React",
  description: "Searchable and filterable product table",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
