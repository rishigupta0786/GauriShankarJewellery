import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { FiPhone } from "react-icons/fi";

export const CONTACT = {
  phoneDisplay: "+91 97955 51369",
  phone: "+919795551369",
  whatsapp: "https://wa.me/919795551369",
  instagram:
    "https://www.instagram.com/gaurishankar_jewellers1569?utm_source=qr&igsh=MWgxbjVnZDd1OGxx",
  facebook: "https://facebook.com/your-profile",
};

export default function Footer() {
  return (
    <footer className="relative overflow-x-clip border-t border-gold/15 bg-gradient-to-b from-transparent to-ink/70">
      <div className="absolute -top-40 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-violet-600/25 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-6 pt-20 pb-10">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <Image src="/logotext.png" alt="Gauri Shankar Jewellers" width={320} height={100} className="w-64 h-auto -ml-4" />
            <p className="mt-4 max-w-sm font-display text-2xl italic leading-snug text-ivory/70">
              Four generations of purity, trust and the art of fine jewellery.
            </p>
          </div>

          <div>
            <p className="eyebrow mb-5">Explore</p>
            <ul className="space-y-3 text-ivory/70">
              {[
                ["Home", "/"],
                ["Collections", "/#collections"],
                ["Our story", "/about"],
                ["Contact", "/contact"],
              ].map(([n, h]) => (
                <li key={n}>
                  <Link href={h} className="font-display text-2xl hover:text-gold-light hover:pl-2 transition-all duration-300">
                    {n}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-5">Visit & connect</p>
            <p className="font-display text-2xl text-ivory/80">Mahrajganj, Ghazipur</p>
            <p className="text-ivory/50 text-sm">Uttar Pradesh, India</p>
            <a href={`tel:${CONTACT.phone}`} className="mt-5 inline-flex items-center gap-2 text-gold-light hover:text-white transition-colors">
              <FiPhone /> {CONTACT.phoneDisplay}
            </a>
            <div className="mt-6 flex gap-3">
              {[
                { i: <FaWhatsapp />, h: CONTACT.whatsapp, l: "WhatsApp" },
                { i: <FaInstagram />, h: CONTACT.instagram, l: "Instagram" },
                { i: <FaFacebookF />, h: CONTACT.facebook, l: "Facebook" },
              ].map((s) => (
                <a
                  key={s.l}
                  href={s.h}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.l}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 text-gold-light hover:bg-gold hover:text-ink hover:-translate-y-1 transition-all duration-300"
                >
                  {s.i}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="hairline mt-16" />
        <div className="mt-6 flex flex-col items-center justify-between gap-2 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} Gauri Shankar Jewellers. All rights reserved.</p>
          <p className="tracking-[0.25em] uppercase">Purity · Trust · Heritage</p>
        </div>
      </div>
    </footer>
  );
}
