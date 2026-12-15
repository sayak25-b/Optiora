import {
  ShieldCheck,
  LockKeyhole,
  Database,
  Eye,
  Users,
  Cookie,
  UserCheck,
  RefreshCw,
  Mail,
  ArrowLeft,
} from "lucide-react";
import { Link } from "react-router-dom";

const sections = [
  {
    number: "01",
    icon: Database,
    title: "Information We Collect",
    content:
      "We may collect information that you provide directly when you create an account, contact us, or use Optiora. This may include your name, email address, mobile number, organization information, and information entered into the platform.",
    points: [
      "Account and profile information",
      "Business and organization information",
      "Product, customer, sales and inventory data",
      "Messages and support requests",
      "Basic technical and device information",
    ],
  },
  {
    number: "02",
    icon: Eye,
    title: "How We Use Your Information",
    content:
      "We use collected information to provide, maintain, improve and personalize Optiora's services. Business data may also be processed to generate analytics, forecasts and insights requested by the user.",
    points: [
      "Provide and operate our platform",
      "Generate analytics and business insights",
      "Provide sales and demand predictions",
      "Improve platform performance and user experience",
      "Communicate important service updates",
      "Prevent misuse, fraud and security threats",
    ],
  },
  {
    number: "03",
    icon: Users,
    title: "Data Sharing & Disclosure",
    content:
      "We do not sell your personal information. We may share limited information with trusted service providers when necessary to operate our platform, provide technical services, maintain infrastructure, or comply with legal obligations.",
    points: [
      "Service providers supporting our infrastructure",
      "Analytics and technology providers where applicable",
      "Legal authorities when required by law",
      "Other parties with your explicit consent",
    ],
  },
  {
    number: "04",
    icon: LockKeyhole,
    title: "Data Security",
    content:
      "We take reasonable technical and organizational measures to protect information against unauthorized access, alteration, disclosure or destruction. However, no internet-based service can guarantee absolute security.",
    points: [
      "Secure authentication practices",
      "Access controls",
      "Protected data transmission where applicable",
      "Regular monitoring and security improvements",
    ],
  },
  {
    number: "05",
    icon: Cookie,
    title: "Cookies & Analytics",
    content:
      "Optiora may use cookies or similar technologies to maintain sessions, remember preferences, understand platform usage and improve our services. You may be able to control cookies through your browser settings.",
  },
  {
    number: "06",
    icon: UserCheck,
    title: "Your Rights",
    content:
      "Depending on applicable law, you may have rights regarding your personal information. These may include requesting access, correction or deletion of certain information.",
    points: [
      "Request access to your information",
      "Request correction of inaccurate information",
      "Request deletion where legally applicable",
      "Withdraw certain permissions or consent",
      "Contact us with privacy-related questions",
    ],
  },
  {
    number: "07",
    icon: RefreshCw,
    title: "Changes to This Policy",
    content:
      "We may update this Privacy Policy when our services, technology or legal requirements change. Updated versions will be published on this page with a revised 'Last Updated' date.",
  },
];

function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Navbar */}
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
          <Link to="/" className="inline-flex items-center gap-2 text-xl font-bold tracking-tight">
            <img src="/logo.png" alt="Optiora logo" className="h-9 w-9 rounded-lg object-contain" />
            <span>Optiora.</span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm text-slate-600 md:flex">
            <Link to="/" className="transition hover:text-cyan-700">
              Home
            </Link>
            <a href="/#product" className="transition hover:text-cyan-700">
              Features
            </a>
            <a href="/#how-it-works" className="transition hover:text-cyan-700">
              How It Works
            </a>
            <a href="/#pricing" className="transition hover:text-cyan-700">
              Pricing
            </a>
            <Link to="/about" className="transition hover:text-cyan-700">
              About
            </Link>
            <Link to="/blog" className="transition hover:text-cyan-700">
              Blog
            </Link>
          </nav>

          <Link
            to="/"
            className="rounded-full border border-cyan-300 px-5 py-2 text-sm text-cyan-700 transition hover:bg-cyan-50"
          >
            Back to Home
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white">
        <div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-cyan-400/10 blur-[120px]" />
        <div className="absolute right-0 top-20 h-80 w-80 rounded-full bg-violet-500/10 blur-[130px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div>
            <span className="inline-flex rounded-full border border-cyan-200 bg-cyan-50 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-cyan-700">
              Privacy Policy
            </span>

            <h1 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Your Privacy
              <span className="block text-cyan-600">Matters to Us</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
              At Optiora, we are committed to protecting your personal
              information and being transparent about how we collect, use and
              safeguard your data.
            </p>

            <div className="mt-6 flex items-center gap-3 text-sm text-slate-500">
              <ShieldCheck size={18} className="text-cyan-600" />
              Last updated: September 18, 2026
            </div>
          </div>

          {/* Privacy Image */}
          <div className="relative">
            <div className="absolute inset-0 rounded-3xl bg-cyan-400/10 blur-3xl" />

            <div className="relative overflow-hidden rounded-3xl border border-cyan-200 bg-white p-3 shadow-xl shadow-slate-200/60">
              <img
                src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1200&q=80"
                alt="Privacy and data security"
                className="h-[320px] w-full rounded-2xl object-cover sm:h-[400px]"
              />

              <div className="absolute bottom-8 left-8 right-8 rounded-2xl border border-white/80 bg-white/90 p-5 shadow-lg backdrop-blur-xl">
                <div className="flex items-center gap-4">
                  <div className="rounded-xl bg-cyan-400/10 p-3">
                    <LockKeyhole className="text-cyan-400" />
                  </div>

                  <div>
                    <p className="font-semibold text-slate-900">
                      Your Data. Your Trust.
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      Security and privacy are important to us.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <main className="mx-auto max-w-5xl px-6 py-16 lg:px-8">
        <div className="space-y-5">
          {sections.map((section) => {
            const Icon = section.icon;

            return (
              <section
                key={section.number}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-cyan-300 hover:shadow-md sm:p-8"
              >
                <div className="flex gap-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cyan-600 text-sm font-bold text-white">
                    {section.number}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <Icon size={20} className="text-cyan-600" />

                      <h2 className="text-xl font-semibold text-slate-900">
                        {section.title}
                      </h2>
                    </div>

                    <p className="mt-4 text-sm leading-7 text-slate-600">
                      {section.content}
                    </p>

                    {section.points && (
                      <ul className="mt-4 space-y-2">
                        {section.points.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-3 text-sm text-slate-600"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        {/* Trust Card */}
        <div className="mt-8 rounded-2xl border border-cyan-200 bg-cyan-50 p-6 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="rounded-2xl bg-cyan-400/10 p-4">
              <ShieldCheck size={32} className="text-cyan-400" />
            </div>

            <div>
              <h3 className="font-semibold text-cyan-700">
                Your Trust Drives Us
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                We are committed to keeping your information safe, secure and
                handled responsibly while you use Optiora.
              </p>
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="mt-12 rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <Mail className="mx-auto text-cyan-400" size={30} />

          <h2 className="mt-4 text-2xl font-bold">
            Have a Privacy Question?
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-600">
            If you have questions about this Privacy Policy or how Optiora
            handles information, please contact our team.
          </p>

          <a
            href="mailto:hello@optiora.com"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan-700 hover:text-cyan-800"
          >
            hello@optiora.com
          </a>
        </div>

        <Link
          to="/"
          className="mt-10 inline-flex items-center gap-2 text-sm text-slate-600 transition hover:text-cyan-700"
        >
          <ArrowLeft size={16} />
          Back to Optiora
        </Link>
      </main>

      <LegalFooter />
    </div>
  );
}

function LegalFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row">
          <div>
            <div className="flex items-center gap-2 text-lg font-bold">
              <img src="/logo.png" alt="Optiora logo" className="h-8 w-8 rounded-lg object-contain" />
              <span>Optiora.</span>
            </div>

            <p className="mt-2 max-w-xs text-xs leading-5 text-slate-500">
              Intelligent Business Growth & Predictive Analytics Platform
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs text-slate-500">
            <Link to="/about" className="hover:text-cyan-700">
              About Us
            </Link>
            <Link to="/blog" className="hover:text-cyan-700">
              Blog
            </Link>
            <Link to="/privacy-policy" className="text-cyan-400">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-cyan-700">
              Terms of Service
            </Link>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-200 pt-6 text-xs text-slate-500">
          © 2026 Optiora. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default PrivacyPolicy;