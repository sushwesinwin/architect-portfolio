import Link from "next/link";
import { Menu } from "lucide-react";

import { Button } from "@/components/ui/button";

const navItems = [
  { label: "All Projects", href: "#all-projects" },
  { label: "Residential", href: "#residential" },
  { label: "Commercial", href: "#commercial" },
  { label: "Hospitality", href: "#hospitality" },
  { label: "Public", href: "#public" },
  { label: "Interior Design", href: "#interior-design" },
];

const sidebarItems = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f5ee] text-[#343434]">
      <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.55),transparent_45%)]" />

      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#343434]/10 bg-[#f7f5ee]/88 backdrop-blur-xl md:left-72 md:border-b-0 md:bg-transparent md:backdrop-blur-none lg:left-80">
        <nav
          aria-label="Project categories"
          className="relative flex h-20 items-center justify-between px-5 sm:px-8 md:h-28 md:justify-end md:pr-10 lg:pr-14"
        >
          <Link href="/" className="flex items-center md:hidden">
            <span className="text-lg font-light leading-none tracking-[0.16em] text-[#343434] transition-colors hover:text-[#df2f26]">
              PyaeSone
            </span>
          </Link>

          <div className="hidden items-center justify-end gap-7 md:flex lg:gap-10">
            {navItems.map((item) => (
              <Button
                key={item.href}
                asChild
                variant="ghost"
                className="h-auto rounded-none px-0 py-0 text-[0.88rem] font-medium capitalize tracking-[-0.03em] text-[#343434] transition-colors hover:bg-transparent hover:text-[#df2f26] lg:text-[0.95rem]"
              >
                <Link href={item.href}>{item.label}</Link>
              </Button>
            ))}
          </div>

          <Button
            variant="outline"
            size="icon"
            className="rounded-full border-[#343434]/20 bg-transparent text-[#343434] hover:border-[#df2f26]/30 hover:text-[#df2f26] md:hidden"
            aria-label="Open navigation menu"
          >
            <Menu className="size-5" />
          </Button>
        </nav>
      </header>

      <aside
        aria-label="Studio navigation"
        className="fixed left-10 top-10 z-40 hidden h-[calc(100vh-5rem)] w-56 flex-col md:flex lg:left-14 lg:w-64"
      >
        <Link
          href="/"
          className="block leading-[0.98] text-[#343434] transition-colors hover:text-[#df2f26]"
        >
          <span className="block text-[1.95rem] font-light tracking-[0.04em] lg:text-[2.2rem]">
            PyaeSone
          </span>
          <span className="mt-2 block text-[0.76rem] font-light lowercase tracking-[0.12em] lg:text-[0.84rem]">
            architect | interior designer
          </span>
        </Link>

        <nav className="absolute top-1/2 flex -translate-y-1/2 flex-col gap-5">
          {sidebarItems.map((item) => (
            <Button
              key={item.href}
              asChild
              variant="ghost"
              className="h-auto justify-start rounded-none px-0 py-0 text-[0.94rem] font-medium capitalize tracking-[0.14em] text-[#343434] transition-colors hover:bg-transparent hover:text-[#df2f26] lg:text-base"
            >
              <Link href={item.href}>{item.label}</Link>
            </Button>
          ))}
        </nav>
      </aside>
    </main>
  );
}
