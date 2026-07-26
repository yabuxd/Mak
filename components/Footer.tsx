import Link from "next/link";
import { Logo } from "@/components/Logo";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/#about", label: "About Us" },
  { href: "/#contact", label: "Contact" },
  { href: "/track", label: "Track Order" },
  { href: "/architecture", label: "Architecture" },
  { href: "/admin", label: "Admin" },
  { href: "/driver", label: "Driver" },
];

export function Footer() {
  return (
    <footer id="contact" className="scroll-mt-16 border-t border-black/10 bg-mak-black text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:py-12 md:grid-cols-3 md:px-6">
        <div>
          <Logo className="[&_span]:text-white" />
          <p className="mt-3 max-w-xs text-sm text-white/70">
            Fresh. Tasty. Delivered. The best pizza &amp; burger in town, delivered to your door fast.
          </p>
        </div>
        <div>
          <h3 className="font-display text-xl tracking-wide">Navigate</h3>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm text-white/80">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-block py-1 transition hover:text-mak-red">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-xl tracking-wide">Contact</h3>
          <p className="mt-3 text-sm text-white/80">Bole, Addis Ababa, Ethiopia</p>
          <p className="text-sm text-white/80">+251 911 000 000</p>
          <p className="break-all text-sm text-white/80">hello@makpizza.et</p>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-white/50">
        © {new Date().getFullYear()} MAK Pizza &amp; Burger. Demo UI only.
      </div>
    </footer>
  );
}
