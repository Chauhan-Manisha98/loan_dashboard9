
import './globals.css';
import Navbar from '../components/Navbar';

export const metadata = {
  title: 'Loan Picks Dashboard',
  description: 'Explore personalized loan products',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
