import './globals.css';
import Layout from '@/components/Layout';

export const metadata = {
  title: 'First Home Membership',
  description: 'Monthly membership support for first-time homeowners.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
