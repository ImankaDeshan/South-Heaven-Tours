import { ThemeProvider } from "../Components/Themecontent";
import Footer from "../Components/Footer";
import "../Utility/Variables.css";
import "./globals.css";

export const metadata = {
  title: "South Heaven Tours - Ahangama, Sri Lanka",
  description: "Journey beyond the ordinary and experience Sri Lanka's breathtaking landscapes, vibrant culture, wild adventures, and hidden gems with a travel experience shaped around you.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap" rel="stylesheet" />
      </head>
      <body>
        <ThemeProvider>
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
