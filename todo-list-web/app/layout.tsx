import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Todo List',
  description: 'A simple todo list frontend for the NestJS GraphQL API',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" style={{ background: '#101010' }}>
      <body style={{ margin: 0, background: '#101010' }}>{children}</body>
    </html>
  );
}
