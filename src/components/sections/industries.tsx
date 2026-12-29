"use client";

import { useState } from "react";
import Link from "next/link";
import { Jost } from "next/font/google";
import { ArrowUpRight, Factory, Landmark, HeartPulse, ShoppingBag, GraduationCap, WalletCards, Pickaxe } from "lucide-react";

const jost = Jost({ subsets: ["latin"], weight: ["300", "500", "700"] });

const HEX = "[clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]";

// Unsplash photos. For production, save them in public/industries/ and use local paths.
const unsplash = (id: string) => `https://unsplash.com/photos/${id}/download?force=true&w=1400`;

const industries = [
  {
    name: "Manufacturing", href: "/industry-manufacturing", icon: Factory,
    text: "Quality, safety and connected plant operations.",
    photo: "https://images.unsplash.com/photo-1647427060118-4911c9821b82?fm=jpg&q=70&w=1400&auto=format&fit=crop"
  },
  {
    name: "Government PSU's", href: "/industry-government", icon: Landmark,
    text: "Secure citizen platforms and accountable public administration.",
    photo: 'https://t3.ftcdn.net/jpg/19/84/77/60/360_F_1984776084_RLO4C8nZd9dGDgnKP8P0hE6oNDqLdEGd.jpg'
  },
{
  name: "Mining",
  href: "/industry-mining",
  icon: Pickaxe,
  text: "Smart mining operations, resource optimization, and safer, more sustainable extraction.",
  photo: "https://images.unsplash.com/photo-1516937941344-00b4e0337589"
},
  {
    name: "Education", href: "/industry-education", icon: GraduationCap,
    text: "Digital learning operations and institutional analytics.",
    photo: 'https://images.pexels.com/photos/8423020/pexels-photo-8423020.jpeg?cs=srgb&dl=pexels-pavel-danilyuk-8423020.jpg&fm=jpg'
  },
   { name: "Fintech", href: "/industry-finance", icon: WalletCards,
    text: "Secure digital experiences, analytics and automation.",
    photo: 'https://asset.peoplematters.in/images/a9af7e42-1263-42e6-9688-37eaa6a058bf.jpg' },
  {
    name: "Retail", href: "/industry-retail", icon: ShoppingBag,
    text: "Customer, inventory and store performance intelligence.",
    photo: 'https://media.istockphoto.com/id/1556119299/photo/empty-aisles-at-a-supermarket.jpg?s=612x612&w=0&k=20&c=jsJAvDjAY2DAMyWE2NMNcr4IguRZjWb_zcspLwMQ6ko='
  },


  {
    name: "Healthcare", href: "/industry-healthcare", icon: HeartPulse,
    text: "Connected care operations and decision support.",
    photo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJNGbynElxb2M6XjmesYTeA88PwB2VKdWhfMEUJCcXwVS6Jht_qMrjHg&s=10'
  },
];

// The photo sits on a gold-and-black gradient, so a failed image still looks designed
const photoStyle = (url: string) => ({
  backgroundImage: `url("${url}"), linear-gradient(135deg, #1a1813, #6b4e00 60%, #e9bd3a)`,
});

export default function Industries() {
  const [active, setActive] = useState(0);

  return (
    <section id="industries" aria-labelledby="industries-title" className="section-padding overflow-hidden">
      <div className="container-main">
        <header className="flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="flex items-center gap-2 text-sm font-bold text-accent">
              <span aria-hidden className={`h-3.5 w-3 bg-gold ${HEX}`} />
              Industry Intelligence
            </p>
            <h2 id="industries-title" className={`${jost.className} mt-4 text-3xl font-light leading-tight sm:text-4xl lg:text-5xl`}>
              Industry-Focused <b className="gradient-text block font-bold">Data and AI Solutions</b>
            </h2>
          </div>
          <Link href="/#contact" className="btn-gold inline-flex shrink-0 items-center gap-2 rounded-full px-6 py-3.5 text-sm transition hover:-translate-y-0.5">
            Explore Industry Solutions <ArrowUpRight size={17} aria-hidden />
          </Link>
        </header>

        {/* Desktop: panels that open on hover or keyboard focus */}
        <ul className="mt-14 hidden h-[580px] gap-3 lg:flex">
          {industries.map(({ name, href, icon: Icon, text, photo }, i) => {
            const open = active === i;
            return (
              <li key={name} className={`min-w-0 transition-[flex-grow] duration-700 ease-out ${open ? "flex-[5]" : "flex-1"}`}>
                <Link
                  href={href}
                  aria-label={name}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group relative block h-full overflow-hidden rounded-[28px] bg-navy text-white shadow-xl outline-offset-4 focus-visible:outline-gold"
                >
                  <span aria-hidden style={photoStyle(photo)} className={`absolute inset-0 bg-cover bg-center transition duration-1000 ${open ? "scale-100" : "scale-110 grayscale-[60%]"}`} />
                  <span aria-hidden className={`absolute inset-0 transition-opacity duration-700 ${open ? "bg-gradient-to-t from-black/90 via-black/25 to-black/10" : "bg-black/55"}`} />
                  <span aria-hidden className={`absolute inset-3 rounded-[22px] border transition-colors duration-700 ${open ? "border-gold/60" : "border-white/10"}`} />

                  <span className="absolute left-0 right-0 top-6 flex flex-col items-center gap-3">
                    <span className={`flex h-14 w-12 items-center justify-center transition-colors duration-500 ${open ? "bg-gold text-on-gold" : "bg-white/15 text-white backdrop-blur"} ${HEX}`}>
                      <Icon size={22} aria-hidden />
                    </span>
                    <span aria-hidden className="text-xs font-bold tabular-nums text-gold-light">{String(i + 1).padStart(2, "0")}</span>
                  </span>

                  {/* Collapsed: the name runs up the side */}
                  <span aria-hidden className={`${jost.className} absolute bottom-8 left-1/2 -translate-x-1/2 rotate-180 whitespace-nowrap text-2xl font-medium transition-opacity duration-300 [writing-mode:vertical-rl] ${open ? "opacity-0" : "opacity-100 delay-300"}`}>
                    {name}
                  </span>

                  {/* Open: full details. Fixed width so the text does not reflow while the panel grows. */}
                  <span className={`absolute bottom-9 left-9 block w-[min(380px,100%-72px)] transition-all duration-500 ${open ? "translate-y-0 opacity-100 delay-300" : "pointer-events-none translate-y-4 opacity-0"}`}>
                    <span aria-hidden className="block h-0.5 w-12 bg-gold" />
                    <span className={`${jost.className} mt-4 block text-4xl font-bold`}>{name}</span>
                    <span className="mt-3 block text-base leading-relaxed text-white/85">{text}</span>
                    <span className="btn-gold mt-6 inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm">
                      Explore <ArrowUpRight size={16} aria-hidden />
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Phones and tablets: swipeable cards */}
        <ul className="-mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] lg:hidden [&::-webkit-scrollbar]:hidden">
          {industries.map(({ name, href, icon: Icon, text, photo }, i) => (
            <li key={name} className="w-[80vw] max-w-[360px] shrink-0 snap-center">
              <Link href={href} className="group relative flex h-[440px] flex-col justify-end overflow-hidden rounded-[28px] bg-navy p-6 text-white shadow-xl">
                <span aria-hidden style={photoStyle(photo)} className="absolute inset-0 bg-cover bg-center transition duration-700 group-active:scale-105" />
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
                <span aria-hidden className="absolute inset-3 rounded-[22px] border border-gold/40" />
                <span className={`btn-gold absolute left-7 top-7 flex h-14 w-12 items-center justify-center ${HEX}`}>
                  <Icon size={22} aria-hidden />
                </span>
                <span aria-hidden className="absolute right-8 top-9 text-sm font-bold tabular-nums text-gold-light">
                  {String(i + 1).padStart(2, "0")} / {String(industries.length).padStart(2, "0")}
                </span>
                <span className="relative px-2 pb-2">
                  <span className="block h-0.5 w-10 bg-gold" />
                  <span className={`${jost.className} mt-3 flex items-center justify-between text-3xl font-bold`}>
                    {name} <ArrowUpRight size={22} aria-hidden className="text-gold-light" />
                  </span>
                  <span className="mt-2 block text-sm leading-relaxed text-white/85">{text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p aria-hidden className="mt-2 text-center text-xs text-muted lg:hidden">Swipe to see more →</p>
      </div>
    </section>
  );
}