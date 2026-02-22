import "./globals.css";
import Navbar from "./components/Navbar";
import BackgroundParticles from "./components/BackgroundParticles";
import ScrollProgress from "./components/ScrollProgress";
import Loader from "./components/Loader";
import CursorGlow from "./components/CursorGlow";
export default function RootLayout({ children }) {
  return (
    <html lang="en">

      <body>
        <Loader />
        <CursorGlow />
       
        <Navbar />
        <div className="animated-bg">
        <div className="bg-orb"></div>
        <div className="bg-orb"></div>
        </div>
        <main style={{ paddingTop: "100px" }}>
          {children}
          
          <ScrollProgress />
        </main>
      </body>
    </html>
  );
}