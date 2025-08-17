export const metadata = {
  title: "hippie — IT",
  description: "Hippie 3D website",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
