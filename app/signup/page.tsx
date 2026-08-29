export default function SignupPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-green-50 px-6 py-12">
      <section className="w-full max-w-md rounded-3xl bg-white p-8 shadow-sm">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-green-950">🌿 유교숲</h1>

          <p className="mt-2 text-sm text-gray-500">
            유치원 선생님들의 숲에 함께해주세요.
          </p>
        </div>

        <form className="mt-8 space-y-5">
          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              이름
            </label>
            <input
              id="name"
              type="text"
              placeholder="이름을 입력해주세요"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-green-600"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              이메일
            </label>
            <input
              id="email"
              type="email"
              placeholder="teacher@example.com"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-green-600"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              비밀번호
            </label>
            <input
              id="password"
              type="password"
              placeholder="비밀번호를 입력해주세요"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-green-600"
            />
          </div>

          <div>
            <label
              htmlFor="organization"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              소속 기관
            </label>
            <input
              id="organization"
              type="text"
              placeholder="유치원 또는 기관명을 입력해주세요"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-green-600"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-green-700 py-3 font-semibold text-white transition hover:bg-green-800"
          >
            회원가입
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          이미 회원이신가요?{" "}
          <a
            href="/login"
            className="font-semibold text-green-700 hover:text-green-800"
          >
            로그인
          </a>
        </p>
      </section>
    </main>
  );
}