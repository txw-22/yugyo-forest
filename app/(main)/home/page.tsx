import Link from "next/link";

const categories = [
    {
        id: "lesson",
        name: "수업 자료",
        icon: "📚",
    },
    {
        id: "decoration",
        name: "환경 구성",
        icon: "🎨",
    },
    {
        id: "event",
        name: "행사 자료",
        icon: "🎈",
    },
    {
        id: "document",
        name: "문서 양식",
        icon: "📋",
    },
];

const latestResources = [
    {
        id: 1,
        title: "겨울 활동지 모음",
        category: "수업 자료",
        author: "숲속선생님",
        icon: "📄",
        background: "#E7EEE2",
        downloads: 0,
        likes: 0,
    },
    {
        id: 2,
        title: "교실 환경 구성",
        category: "환경 구성",
        author: "새싹선생님",
        icon: "🎨",
        background: "#F0E9D7",
        downloads: 0,
        likes: 0,
    },
    {
        id: 3,
        title: "가정통신문 양식",
        category: "문서 양식",
        author: "나무선생님",
        icon: "📋",
        background: "#DCE9E8",
        downloads: 0,
        likes: 0,
    },
];

const latestPosts = [
    {
        id: 1,
        category: "현장 노하우",
        title: "아이들과 함께하는 겨울 놀이 추천해요!",
        author: "숲속선생님",
        comments: 0,
        likes: 0,
    },
    {
        id: 2,
        category: "질문",
        title: "신학기 교실 환경 구성 어떻게 준비하시나요?",
        author: "새싹선생님",
        comments: 0,
        likes: 0,
    },
    {
        id: 3,
        category: "자유 이야기",
        title: "오늘도 모든 선생님들 수고하셨어요 🌿",
        author: "나무선생님",
        comments: 0,
        likes: 0,
    },
];

export default function HomePage() {
    return (
        <main className="mx-auto w-full max-w-[1200px] px-4 py-6 md:px-6 md:py-8">

            {/* 01. 환영 배너 */}
            <section className="relative overflow-hidden rounded-[20px] bg-primary-light p-6 md:p-10">

                {/* 배경 장식 */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full bg-primary/5"
                />

                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-24 right-16 h-56 w-56 rounded-full bg-primary/5"
                />

                {/* 배너 콘텐츠 */}
                <div className="relative z-10">

                    <p className="text-xs font-semibold tracking-widest text-primary">
                        TOGETHER IN THE FOREST
                    </p>

                    <h1 className="mt-4 text-2xl font-bold leading-snug text-primary-dark md:text-4xl">
                        선생님, 오늘도 반가워요!
                    </h1>

                    <p className="mt-3 text-sm text-muted md:text-base">
                        필요한 자료를 찾고 함께 성장해요.
                    </p>

                    {/* 검색창 */}
                    <div className="mt-6 flex max-w-2xl items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3">

                        <svg
                            width="22"
                            height="22"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="shrink-0 text-muted"
                            aria-hidden="true"
                        >
                            <circle cx="11" cy="11" r="7" />
                            <path d="m20 20-4-4" />
                        </svg>

                        <input
                            type="search"
                            aria-label="교육 자료 검색"
                            placeholder="어떤 자료를 찾고 계신가요?"
                            className="min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted"
                        />

                    </div>
                </div>
            </section>
            {/* 02. 자료 카테고리 */}
            <section className="mt-8 md:mt-10">

                <h2 className="text-xl font-bold text-primary-dark">
                    자료 카테고리
                </h2>

                <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">

                    {categories.map((category) => (
                        <Link
                            key={category.id}
                            href={`/resources?category=${category.id}`}
                            className="forest-card flex flex-col items-center justify-center gap-3 py-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary hover:shadow-sm"
                        >
                            <span
                                className="text-3xl md:text-4xl"
                                aria-hidden="true"
                            >
                                {category.icon}
                            </span>

                            <span className="text-sm font-semibold text-foreground">
                                {category.name}
                            </span>
                        </Link>
                    ))}

                </div>
            </section>
            {/* 03. 최신 공유 자료 */}
            <section className="mt-8 md:mt-10">

                {/* 섹션 제목 */}
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-primary-dark">
                        최신 공유 자료
                    </h2>

                    <Link
                        href="/resources"
                        className="text-sm font-medium text-primary hover:underline"
                    >
                        더보기 →
                    </Link>
                </div>

                {/* 자료 카드 목록 */}
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">

                    {latestResources.map((resource) => (
                        <Link
                            key={resource.id}
                            href={`/resources/${resource.id}`}
                            className="forest-card flex flex-col gap-3 transition-all duration-200 hover:-translate-y-1 hover:border-primary hover:shadow-sm"
                        >

                            {/* 자료 썸네일 */}
                            <div
                                style={{ backgroundColor: resource.background }}
                                className="flex aspect-video items-center justify-center rounded-lg"
                            >
                                <span className="text-5xl" aria-hidden="true">
                                    {resource.icon}
                                </span>
                            </div>

                            {/* 카테고리 */}
                            <span className="text-xs font-medium text-primary">
                                {resource.category}
                            </span>

                            {/* 자료 제목 */}
                            <h3 className="truncate font-semibold text-primary-dark">
                                {resource.title}
                            </h3>

                            {/* 작성자 및 통계 */}
                            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-xs text-muted">

                                <span>👤 {resource.author}</span>

                                <div className="flex items-center gap-3">
                                    <span>↓ {resource.downloads}</span>
                                    <span>♡ {resource.likes}</span>
                                </div>

                            </div>
                        </Link>
                    ))}

                </div>
            </section>
            {/* 04. 커뮤니티 미리보기 */}
            <section className="mt-8 md:mt-10">

                {/* 섹션 제목 */}
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-primary-dark">
                        선생님들의 이야기
                    </h2>

                    <Link
                        href="/community"
                        className="text-sm font-medium text-primary hover:underline"
                    >
                        더보기 →
                    </Link>
                </div>

                {/* 게시글 목록 */}
                <div className="forest-card mt-4 divide-y divide-border p-0">

                    {latestPosts.map((post) => (
                        <Link
                            key={post.id}
                            href={`/community/${post.id}`}
                            className="flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-primary-light/30"
                        >

                            {/* 게시글 정보 */}
                            <div className="min-w-0 flex-1">

                                <span className="text-xs font-medium text-primary">
                                    {post.category}
                                </span>

                                <h3 className="mt-1 truncate text-sm font-semibold text-primary-dark md:text-base">
                                    {post.title}
                                </h3>

                                <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-muted">
                                    <span>{post.author}</span>
                                    <span>💬 {post.comments}</span>
                                    <span>♡ {post.likes}</span>
                                </div>

                            </div>

                            {/* 이동 아이콘 */}
                            <span
                                className="shrink-0 text-xl text-muted"
                                aria-hidden="true"
                            >
                                ›
                            </span>

                        </Link>
                    ))}

                </div>
            </section>
        </main>
    );
}