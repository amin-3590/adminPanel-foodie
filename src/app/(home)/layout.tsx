import type { Metadata } from "next";
import "./globals.css";
import "bootstrap/dist/css/bootstrap.rtl.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import BootstrapClient from "@/components/library/BootstrapClient";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Providers from "@/components/library/ProgressBarProvider";
import Header from "@/components/layout/Header";
import SideBar from "@/components/layout/SideBar";
import { AuthProvider } from "@/context/AuthContext";

export const metadata: Metadata = {
  title: "foodie-panel",
  description: "Foodie Website Panel",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" data-scroll-behavior="smooth">
      <body>
        <AuthProvider>
          <Providers>
            <Header />

            <div className="container-fluid">
              <div className="row">
                <SideBar />

                <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4 mt-4">
                  {children}
                </main>

              </div>
            </div>

            <BootstrapClient />
            <ToastContainer />
          </Providers>
        </AuthProvider>

      </body>
    </html>
  );
}
