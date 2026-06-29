import "./globals.css";

export const metadata = {
  title: "Temple Regalia — Masonic Products by Masons, for Masons",
  description:
    "Hand-finished Masonic aprons, jewels, collars and lodge equipment. Made by Masons, for Masons. Bespoke regalia made to order.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
