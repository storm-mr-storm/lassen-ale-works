import Image from "next/image";
import Link from "next/link";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  XSocialIcon,
  YouTubeIcon,
} from "@/components/ui/icons";
import { logoIcon } from "@/lib/images";
import { footerLinks } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white px-5 lg:px-16 py-12 lg:py-20">
      <div className="max-w-[1280px] mx-auto flex flex-col gap-12">
        {/* Main content */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* Column 1 – branding + contact */}
          <div className="flex flex-col gap-6 lg:flex-1">
            <Image
              src={logoIcon}
              alt="Lassen Ale Works"
              width={100}
              height={100}
              className="size-[100px] object-contain"
              unoptimized
            />

            <div className="flex flex-col gap-6 text-sm leading-relaxed">
              <div className="flex flex-col gap-1">
                <p className="font-semibold">Address</p>
                <p className="font-normal text-white/80">
                  702-000 Johnstonville Road<br />Susanville CA 96130
                </p>
              </div>
              <div className="flex flex-col gap-1">
                <p className="font-semibold">Contact</p>
                <div className="flex flex-col underline">
                  <a href="tel:5305550123" className="text-white/80 hover:text-white transition-colors">
                    (530) 555-0123
                  </a>
                  <a href="mailto:info@lassenaleworks.com" className="text-white/80 hover:text-white transition-colors">
                    info@lassenaleworks.com
                  </a>
                </div>
              </div>
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-3">
              <a href="#" aria-label="Facebook" className="text-white/70 hover:text-white transition-colors">
                <FacebookIcon />
              </a>
              <a href="#" aria-label="Instagram" className="text-white/70 hover:text-white transition-colors">
                <InstagramIcon />
              </a>
              <a href="#" aria-label="X (Twitter)" className="text-white/70 hover:text-white transition-colors">
                <XSocialIcon />
              </a>
              <a href="#" aria-label="LinkedIn" className="text-white/70 hover:text-white transition-colors">
                <LinkedInIcon />
              </a>
              <a href="#" aria-label="YouTube" className="text-white/70 hover:text-white transition-colors">
                <YouTubeIcon />
              </a>
            </div>
          </div>

          {/* Column 2 – nav links */}
          <div className="max-w-[400px]">
            <ul className="flex flex-col">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block py-2 text-sm font-semibold text-white/80 hover:text-white transition-colors leading-relaxed"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pt-0 border-t border-white/20">
          <p className="text-sm text-white/70">© 2026 Lassen Ale Works</p>
          <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 text-sm text-white/70 underline">
            <a href="#" className="hover:text-white transition-colors">privacy</a>
            <a href="#" className="hover:text-white transition-colors">terms</a>
            <a href="#" className="hover:text-white transition-colors">cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
