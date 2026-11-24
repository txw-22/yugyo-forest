import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 py-12">
      <section className="forest-card w-full max-w-md p-8 shadow-sm">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-primary-dark">
            🌿 유교숲
          </h1>

          <p className="mt-2 text-sm text-muted">
            선생님, 다시 만나서 반가워요.
          </p>
        </div>

        <form className="mt-8 space-y-5">
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-foreground"
            >
              이메일
            </label>

            <input
              id="email"
              type="email"
              placeholder="teacher@example.com"
              className="w-full rounded-xl border border-border px-4 py-3 outline-none transition focus:border-primary"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium text-foreground"
            >
              비밀번호
            </label>

            <input
              id="password"
              type="password"
              placeholder="비밀번호를 입력해주세요"
              className="w-full rounded-xl border border-border px-4 py-3 outline-none transition focus:border-primary"
            />
          </div>

          <button
            type="button"
            className="btn-primary w-full"
          >
            로그인
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-muted">
          아직 유교숲 회원이 아니신가요?{" "}
          <Link
            href="/signup"
            className="font-semibold text-primary hover:text-primary-dark"
          >
            회원가입
          </Link>
        </p>
      </section>
    </main>
  );
}