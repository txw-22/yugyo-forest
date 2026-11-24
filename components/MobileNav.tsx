"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menus = [
    { name: "홈", href: "/home", icon: "🏠" },
    { name: "자료 공유", href: "/resources", icon: "📚" },
    { name: "커뮤니티", href: "/community", icon: "💬" },
    { name: "마이페이지", href: "/mypage", icon: "👤" },
];

export default function MobileNav() {
    const pathname = usePathname();

    return (
        <nav
            aria-label="모바일 내비게이션"
            className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-surface md:hidden"
        >
            <div className="flex items-center justify-around pb-[env(safe-area-inset-bottom)]">
                {menus.map((menu) => {
                    const isActive =
                        pathname === menu.href ||
                        pathname.startsWith(`${menu.href}/`);

                    return (
                        <Link
                            key={menu.href}
                            href={menu.href}
                            aria-current={isActive ? "page" : undefined}
                            className={`flex flex-1 flex-col items-center justify-center gap-1 py-3 transition-colors ${isActive
                                    ? "font-semibold text-primary"
                                    : "text-muted"
                                }`}
                        >
                            <span className="text-xl" aria-hidden="true">
                                {menu.icon}
                            </span>

                            <span className="text-xs">
                                {menu.name}
                            </span>
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
}