import React from "react";
import Sidebar from "../components/sidebar";
import "../globals.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import Navbar from "../components/parentsection";
export const metadata = {
  title: "admin dashboard",
  description: "Waqf donation and management platform",
};
export default function RootLayout({ children }) {

  return (

   <html lang="en">
  <body>
    <div className="flex h-screen">

      {/* Sidebar */}
      <Sidebar />

      {/* Main area */}
      <div className="flex flex-col flex-1">

        {/* Navbar */}
        <Navbar />

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-4">
          {children}
        </main>

      </div>

    </div>
  </body>
</html>
  );
}