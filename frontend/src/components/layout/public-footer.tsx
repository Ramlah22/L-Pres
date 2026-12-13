import Link from "next/link";
import { LpresLogo } from "@/components/brand/jari-logo";

type PublicFooterProps = {
  includeHeroPhotoCredit?: boolean;
};

export function PublicFooter({ includeHeroPhotoCredit = false }: PublicFooterProps) {
  return (
    <footer className="bg-[#e9ede5] px-5 pb-6 pt-10 sm:px-8 sm:pb-7 sm:pt-14">
      <div className="mx-auto grid max-w-7xl gap-9 sm:grid-cols-2 lg:grid-cols-[1.25fr_.75fr_.85fr_1.1fr] lg:gap-12">
        <div>
          <Link href="/" aria-label="L-PRES home">
            <LpresLogo size={30} />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-6 text-[#657064]">
            One connected livestock platform for farm records, early health support, safe drug tracking, extension advice, security, insurance access, and weather alerts.
          </p>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[.12em] text-[#3b4a3d]">Explore</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#657064]">
            <li>
              <Link className="transition-colors hover:text-[#244b35]" href="/#features">
                Platform features
              </Link>
            </li>
            <li>
              <Link className="transition-colors hover:text-[#244b35]" href="/#how-it-connects">
                How it works together
              </Link>
            </li>
            <li>
              <Link className="transition-colors hover:text-[#244b35]" href="/#who-it-is-for">
                Who it&apos;s built for
              </Link>
            </li>
            <li>
              <Link className="transition-colors hover:text-[#244b35]" href="/about">
                About L-PRES
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[.12em] text-[#3b4a3d]">Get started</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#657064]">
            <li>
              <Link className="transition-colors hover:text-[#244b35]" href="/register">
                Create a farm account
              </Link>
            </li>
            <li>
              <Link className="transition-colors hover:text-[#244b35]" href="/login">
                Sign in
              </Link>
            </li>
            <li>
              <Link className="transition-colors hover:text-[#244b35]" href="/#faq">
                Common questions
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[.12em] text-[#3b4a3d]">Contact</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#657064]">
            <li>
              <a className="transition-colors hover:text-[#244b35]" href="mailto:info@lpres.ng">
                info@lpres.ng
              </a>
            </li>
            <li>
              <a className="transition-colors hover:text-[#244b35]" href="tel:+2348133153568">
                0813 315 3568
              </a>
            </li>
            <li className="pt-1 leading-5">Livestock &amp; Agricultural Intelligence Platform · Nigeria</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-7xl flex-col items-center justify-center gap-1 pt-5 text-center text-[11px] leading-5 text-[#7a8378]">
        <p>&copy; {new Date().getFullYear()} L-PRES. All rights reserved.</p>
        {includeHeroPhotoCredit ? <p></p> : null}
      </div>
    </footer>
  );
}
