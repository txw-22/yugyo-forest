"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function SignupPage() {
    const supabase = createClient();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [organization, setOrganization] = useState("");

    const [message, setMessage] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    async function handleSignup(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        setMessage("");
        setIsLoading(true);

        /*
          email과 password는 Supabase Auth 계정 정보로 저장
          name과 organization은 user metadata에 저장
        */
        const { error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    name,
                    organization,
                },
            },
        });

        if (error) {
            setMessage(error.message);
            setIsLoading(false);
            return;
        }

        setMessage(
            "회원가입이 완료되었습니다. 이메일 인증 메일을 확인해주세요."
        );

        setIsLoading(false);
    }

    return (
        <main className="flex min-h-screen items-center justify-center bg-background px-6 py-12">
            <section className="forest-card w-full max-w-md p-8 shadow-sm">
                <div className="text-center">
                    <h1 className="text-3xl font-bold text-primary-dark">
                        🌿 유교숲
                    </h1>

                    <p className="mt-2 text-sm text-muted">
                        유치원 선생님들의 숲에 함께해주세요.
                    </p>
                </div>

                <form onSubmit={handleSignup} className="mt-8 space-y-5">
                    <div>
                        <label
                            htmlFor="name"
                            className="mb-2 block text-sm font-medium text-foreground"
                        >
                            이름
                        </label>

                        <input
                            id="name"
                            type="text"
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            placeholder="이름을 입력해주세요"
                            required
                            className="w-full rounded-xl border border-border px-4 py-3 outline-none transition focus:border-primary"
                        />
                    </div>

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
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            placeholder="teacher@example.com"
                            required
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
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            placeholder="비밀번호를 입력해주세요"
                            minLength={6}
                            required
                            className="w-full rounded-xl border border-border px-4 py-3 outline-none transition focus:border-primary"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="organization"
                            className="mb-2 block text-sm font-medium text-foreground"
                        >
                            소속 기관
                        </label>

                        <input
                            id="organization"
                            type="text"
                            value={organization}
                            onChange={(event) => setOrganization(event.target.value)}
                            placeholder="유치원 또는 기관명을 입력해주세요"
                            required
                            className="w-full rounded-xl border border-border px-4 py-3 outline-none transition focus:border-primary"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {isLoading ? "가입 중..." : "회원가입"}
                    </button>
                </form>

                {message && (
                    <p className="mt-4 text-center text-sm text-muted">
                        {message}
                    </p>
                )}

                <p className="mt-6 text-center text-sm text-muted">
                    이미 회원이신가요?{" "}
                    <Link
                        href="/login"
                        className="font-semibold text-primary hover:text-primary-dark"
                    >
                        로그인
                    </Link>
                </p>
            </section>
        </main>
    );
}