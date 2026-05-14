

import "../globals.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
export const metadata = {
  title: "Home",
  description: "Waqf donation and management platform",
};
export default function RootLayout({ children }) {

  return (

    <html lang="en">
      <body>
        
       <main className="ml-10" style={{}}></main>
        {children}
      
      </body>
    </html>
  );
}