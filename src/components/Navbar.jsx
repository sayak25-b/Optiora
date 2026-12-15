import { useState } from "react";
import { ArrowRight, Mail, Menu, Phone, ShieldCheck, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import Logo from "./Logo";
import { getCurrentUser, signOut } from "../lib/localAuth";

function Navbar() {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState(() => getCurrentUser());

  const handleSignOut = () => {
    signOut();
    setUser(null);
    setMobileOpen(false);
    navigate("/");
  };

  const links = [
    {
      label: "Product",
      href: "#product",
    },
    {
      label: "How It Works",
      href: "#how-it-works",
    },
    {
      label: "Intelligence",
      href: "#intelligence",
    },
    /**{
      label: "Pricing",
      href: "#pricing",
    },**/
    {
      label: "About",
      href: "/#businesses",
    },
  ];

  return (
    <nav className="fixed left-0 right-0 top-0 z-50 border-b border-blue/10 bg-violet-800/80 backdrop-blur-xl">
      <div className="border-b border-white/10 bg-slate-950/90">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2 text-[11px] text-slate-300 sm:px-6 sm:text-xs lg:px-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a href="mailto:optioraofficial@gmail.com" className="inline-flex items-center gap-1.5 transition hover:text-cyan-300">
              <Mail size={14} />
              optioraofficial@gmail.com
            </a>
            <a href="tel:+915369821345" className="inline-flex items-center gap-1.5 transition hover:text-cyan-300">
              <Phone size={14} />
              +91 53698 21345
            </a>
          </div>
          <Link
            to={user?.role === "admin" ? "/admin" : "/login"}
            className="inline-flex items-center gap-1.5 rounded-md border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-1.5 font-semibold text-cyan-200 transition hover:border-cyan-300/60 hover:bg-cyan-400/20"
          >
            <ShieldCheck size={14} />
            Admin Control
          </Link>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2.5 lg:px-8">

        {/* Logo */}
        <Link to="/">
          <Logo />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-10 md:flex">

          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-slate-100 transition hover:text-white"
            >
              {link.label}
            </a>
          ))}

        </div>

        {/* Right Side */}
        <div className="hidden items-center gap-5 md:flex">

          {user ? (
            <button type="button" onClick={handleSignOut} className="text-sm text-slate-100 transition hover:text-white">
              Sign out
            </button>
          ) : (
            <>
              <Link to="/login" className="text-sm text-slate-100 transition hover:text-white">
                Login
              </Link>
              <Link
                to="/register"
                className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-green-600 to-yellow-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-900/30 transition hover:scale-105"
              >
                Get Started
                <ArrowRight size={16} />
              </Link>
            </>
          )}

        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-lg border border-white/10 p-2 text-white md:hidden"
        >
          {mobileOpen ? (
            <X size={22} />
          ) : (
            <Menu size={22} />
          )}
        </button>

      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-slate-950 px-4 py-4 md:hidden">

          <div className="flex flex-col gap-5">

            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-slate-300 hover:text-white"
              >
                {link.label}
              </a>
            ))}

            {user?.role === "admin" && (
              <Link to="/admin" onClick={() => setMobileOpen(false)} className="text-cyan-200 hover:text-white">
                Admin console
              </Link>
            )}
            {user ? (
              <button type="button" onClick={handleSignOut} className="w-fit text-left text-slate-100 hover:text-cyan-400">
                Sign out
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="text-slate-100 hover:text-cyan-400"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-fit items-center gap-2 rounded-lg bg-violet-600 px-4.5 py-2.5 font-semibold text-white"
                >
                  Get Started
                  <ArrowRight size={16} />
                </Link>
              </>
            )}

          </div>

        </div>
      )}

    </nav>
  );
}

export default Navbar;