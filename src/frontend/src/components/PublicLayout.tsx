import { Link, useRouterState } from "@tanstack/react-router";
import { GraduationCap, Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Students", to: "/students" },
];

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const router = useRouterState();
  const currentPath = router.location.pathname;

  return (
    <div className="min-h-screen flex flex-col bg-[oklch(0.97_0.01_230)]">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-[oklch(0.13_0.08_265)] text-white shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[60px]">
            {/* Brand */}
            <Link
              to="/"
              className="flex items-center gap-2.5 font-display font-bold text-base tracking-tight"
            >
              <div className="w-8 h-8 rounded-full bg-[oklch(0.55_0.2_195)] flex items-center justify-center">
                <GraduationCap className="w-4.5 h-4.5 text-white" />
              </div>
              <span className="text-white leading-tight">
                SRMS{" "}
                <span className="hidden sm:inline text-white/60 font-normal text-sm">
                  — Student Result Management System
                </span>
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  data-ocid={`nav.${link.label.toLowerCase()}_link`}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-smooth ${
                    currentPath === link.to
                      ? "bg-white/20 text-white"
                      : "text-white/75 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/admin"
                data-ocid="nav.admin_link"
                className="ml-3 px-4 py-2 bg-[oklch(0.55_0.2_195)] text-white rounded-md text-sm font-semibold hover:bg-[oklch(0.5_0.2_195)] transition-smooth"
              >
                Admin
              </Link>
            </nav>

            {/* Mobile toggle */}
            <button
              className="md:hidden p-2 rounded-md text-white/75 hover:text-white hover:bg-white/10 transition-smooth"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              type="button"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden bg-[oklch(0.10_0.07_265)] border-t border-white/10">
            <div className="px-4 py-3 flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-smooth ${
                    currentPath === link.to
                      ? "bg-white/20 text-white"
                      : "text-white/70 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/admin"
                onClick={() => setMobileOpen(false)}
                className="mt-1 px-3 py-2 bg-[oklch(0.55_0.2_195)] text-white rounded-md text-sm font-semibold text-center"
              >
                Admin
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-[oklch(0.13_0.08_265)] text-white/60 text-sm py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="font-display font-semibold text-white/90">
            © SRMS — Student Result Management System
          </span>
          <span>
            © {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              className="text-[oklch(0.7_0.18_195)] hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              caffeine.ai
            </a>
          </span>
        </div>
      </footer>
    </div>
  );
}
