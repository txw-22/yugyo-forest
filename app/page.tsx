import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-green-50">
      <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <p className="mb-4 text-sm font-medium tracking-widest text-green-700">
          KINDERGARTEN TEACHER COMMUNITY
        </p>

        <h1 className="text-5xl font-bold tracking-tight text-green-950 sm:text-6xl">
          🌿 유교숲
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-8 text-green-900/70">
          유치원 선생님들을 위한
          <br />
          자료 공유 공간
        </p>

        <p className="mt-4 max-w-lg text-sm leading-6 text-green-900/60">
          필요한 자료를 찾고,
          <br />
          내가 가진 자료를 나누고,
          <br />
          선생님들과 함께 성장해요.
        </p>

        <div className="mt-10 flex gap-4">
          <Link
            href="/login"
            className="rounded-full bg-green-700 px-7 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
          >
            로그인
          </Link>

          <Link
            href="/signup"
            className="rounded-full border border-green-700 px-7 py-3 text-sm font-semibold text-green-700 transition hover:bg-green-100"
          >
            회원가입
          </Link>
        </div>
      </section>
    </main>
  );
}