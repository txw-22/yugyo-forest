"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menus = [
    { name: "홈", href: "/home" },
    { name: "자료 공유", href: "/resources" },
    { name: "커뮤니티", href: "/community" },
];

export default function Header() {
    const pathname = usePathname();

    return (
        <header className="sticky top-0 z-50 border-b border-border bg-surface">
            <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4 md:px-6">

                {/* 로고 */}
                <Link
                    href="/home"
                    className="text-lg font-bold text-primary-dark md:text-xl"
                >
                    🌿 유교숲
                </Link>

                {/* 내비게이션 */}
                <nav className="hidden items-center gap-8 md:flex">
                    {menus.map((menu) => {
                        const isActive =
                            pathname === menu.href ||
                            pathname.startsWith(`${menu.href}/`);

                        return (
                            <Link
                                key={menu.href}
                                href={menu.href}
                                className={`border-b-2 py-5 text-sm font-medium transition-colors ${isActive
                                    ? "border-primary text-primary"
                                    : "border-transparent text-muted hover:text-primary"
                                    }`}
                            >
                                {menu.name}
                            </Link>
                        );
                    })}
                </nav>

                {/* 프로필 */}
                <Link
                    href="/mypage"
                    aria-label="마이페이지"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-light text-primary"
                >
                    <svg
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <circle cx="12" cy="8" r="4" />
                        <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
                    </svg>
                </Link>

            </div>
        </header>
    );
}