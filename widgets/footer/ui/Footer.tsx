import { House } from "lucide-react";
import Link from "next/link";

const SUPPORT_EMAIL = "kod07510@gmail.com";

const columns = [
  {
    title: "서비스",
    links: [
      { label: "숙소 둘러보기", href: "/listings" },
      { label: "평점 높은 숙소", href: "/listings?sort=rating" },
      { label: "저장한 숙소", href: "/mypage/wishlists" },
    ],
  },
  {
    title: "고객지원",
    links: [
      {
        label: "1:1 문의",
        href: `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("[쉼터] 1:1 문의")}`,
      },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-brand-100 bg-white pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="group mb-6 flex w-max items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-900 text-white transition-transform group-hover:scale-105">
                <House size={18} />
              </div>
              <span className="text-xl font-bold tracking-tight text-brand-900">
                쉼터
              </span>
            </Link>
            <p className="text-sm leading-relaxed break-keep text-brand-500">
              당신을 위한 온전한 휴식,
              <br />
              프리미엄 감성 숙소 예약 플랫폼
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="mb-5 font-bold text-brand-900">{col.title}</h4>
              <ul className="space-y-3 text-sm text-brand-500">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith("mailto:") ? (
                      <a
                        href={link.href}
                        className="transition-colors hover:text-brand-900"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="transition-colors hover:text-brand-900"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-brand-100 pt-8 md:flex-row">
          <p className="font-satoshi text-sm text-brand-400">
            © 2026 쉼터 프로젝트
          </p>
          <a
            href="https://github.com/kod0751/simpyo"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-brand-500 transition-colors hover:text-brand-900"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
