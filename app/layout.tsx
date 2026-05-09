import './globals.css';
import Navbar from '../components/Navbar';
import AnimatedBackground from '../components/AnimatedBackground';

export const metadata = {
  title: "Study Time Dashboard",
  description: "Personal interview preparation dashboard"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        <div className="min-h-screen relative">
          <AnimatedBackground />
          <Navbar />
          <main className="max-w-7xl mx-auto px-6 py-12">{children}</main>
        </div>
      </body>
    </html>
  );
}
