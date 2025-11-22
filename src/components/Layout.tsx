import { ReactNode } from "react";
import Navbar from "./Navbar";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <footer className="bg-card border-t border-border py-8 mt-16">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p className="mb-2">
            <strong className="text-foreground">WEROK</strong> - Website Edukasi Rokok
          </p>
          <p>
            Bersama menciptakan generasi yang lebih sehat dan bebas dari bahaya rokok
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
