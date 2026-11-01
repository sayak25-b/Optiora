import { Link } from "react-router-dom";

function Logo() {
  return (
    <Link
      to="/"
      className="inline-flex items-center gap-2.5 shrink-0 group"
      aria-label="Optiora Home"
    >
      <img
        src="/logo.png"
        alt="Optiora Logo"
        className="h-10 w-10 object-contain shrink-0 border-collapse rounded-lg border-2"
      />

      <span className="text-[22px] leading-none font-extrabold tracking-tight text-white">
        OPTIORA<span className="text-cyan-400">.</span>
      </span>
    </Link>
  );
}

export default Logo;