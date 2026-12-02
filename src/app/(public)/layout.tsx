import { BottomNav } from "@/components/mobile/BottomNav";
import Link from "next/link";
import { Phone, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { PageTransition, HoverLift } from "@/components/animations";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-40 bg-white border-b shadow-sm">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold"
            >
              W
            </motion.div>
            <span className="font-heading font-bold text-lg text-primary hidden sm:block">WESTTRON</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {[
              { name: "Home", href: "/" },
              { name: "About Us", href: "/about" },
              { name: "Services", href: "/services" },
              { name: "Projects", href: "/projects" },
              { name: "HSE & Quality", href: "/hse" },
              { name: "Contact", href: "/contact" },
            ].map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-gray-600 hover:text-primary transition-colors relative group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a href="tel:+2348072281298" className="hidden md:flex items-center gap-1 text-sm text-gray-600 hover:text-primary">
              <Phone size={16} />
              <span>+234 807 228 1298</span>
            </a>
            <HoverLift>
              <Link href="/contact" className="bg-accent text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-700 transition-colors">
                Get Quote
              </Link>
            </HoverLift>
          </div>
        </div>
      </header>

      <main className="flex-1 pb-20 md:pb-0">
        <PageTransition>{children}</PageTransition>
      </main>

      {/* Footer */}
      <footer className="bg-neutral-dark text-white py-8 pb-24 md:pb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-heading font-bold text-lg mb-4">WESTTRON</h3>
              <p className="text-gray-400 text-sm">
                Premier indigenous oil and gas service provider driven by excellence and innovation.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <p className="text-gray-400 text-sm flex items-center gap-2 mb-2">
                <Mail size={14} /> westtronengrltd@gmail.com
              </p>
              <p className="text-gray-400 text-sm">179 Eket/Oron Road, Eket, Akwa Ibom</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Certifications</h4>
              <p className="text-gray-400 text-sm">NMDPRA Permit: Valid until Apr 2026</p>
              <p className="text-gray-400 text-sm">NUPRC Permit: Valid until Apr 2026</p>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-500 text-sm">
            © {new Date().getFullYear()} WESTTRON ENGINEERING SERVICES LTD. RC: 6902159
          </div>
        </div>
      </footer>

      <BottomNav />
    </div>
  );
}