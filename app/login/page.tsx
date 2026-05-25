"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { staticAccounts } from "../lib/mock-data";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState(staticAccounts.student.email);
  const [message, setMessage] = useState("Use student@test.com or teacher@test.com. Any password works.");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const normalizedEmail = email.trim().toLowerCase();

    if (normalizedEmail === staticAccounts.teacher.email) {
      router.push("/teacher/dashboard");
      return;
    }

    if (normalizedEmail === staticAccounts.student.email) {
      router.push("/student/dashboard");
      return;
    }

    setMessage("That static account does not exist. Try teacher@test.com or student@test.com.");
  }

  return (
    <main className="min-h-screen bg-[#f7f9f5] text-[#17211e]">
      <div className="grid min-h-screen lg:grid-cols-[0.95fr_1.05fr]">
        <section className="flex flex-col justify-between px-6 py-8 lg:px-12">
          <Link href="/" className="flex w-fit items-center gap-3">
            <span className="grid size-10 place-items-center rounded-lg bg-[#17211e] text-sm font-black text-white shadow-[4px_4px_0_#f2c75c]">
              SF
            </span>
            <span className="text-xl font-black">ScriptFlow</span>
          </Link>

          <div className="mx-auto w-full max-w-md py-12">
            <p className="text-sm font-black uppercase tracking-[0.18em] text-[#5b8f84]">
              Static preview login
            </p>
            <h1 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">
              Choose a role by email.
            </h1>
            <p className="mt-4 leading-7 text-[#52605a]">
              Login routes you into the matching dashboard. This is UI-only, so
              the password field accepts anything.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-8 rounded-lg border border-[#dbe6df] bg-white p-6 shadow-[0_20px_60px_rgba(23,33,30,0.08)]"
            >
              <label className="block">
                <span className="text-sm font-black text-[#26342f]">Email address</span>
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="mt-2 w-full rounded-md border border-[#cfdcd4] bg-[#fbfcf8] px-4 py-3 text-sm font-semibold outline-none transition focus:border-[#5db7a7] focus:ring-4 focus:ring-[#5db7a7]/15"
                />
              </label>

              <label className="mt-5 block">
                <span className="text-sm font-black text-[#26342f]">Password</span>
                <input
                  type="password"
                  placeholder="Any password"
                  className="mt-2 w-full rounded-md border border-[#cfdcd4] bg-[#fbfcf8] px-4 py-3 text-sm font-semibold outline-none transition focus:border-[#5db7a7] focus:ring-4 focus:ring-[#5db7a7]/15"
                />
              </label>

              <div className="mt-4 grid gap-3 rounded-md bg-[#f7f9f5] p-3 text-sm font-bold text-[#52605a]">
                <button
                  type="button"
                  onClick={() => setEmail(staticAccounts.student.email)}
                  className="rounded-md border border-[#dbe6df] bg-white px-3 py-2 text-left hover:border-[#5db7a7]"
                >
                  Student demo: {staticAccounts.student.email}
                </button>
                <button
                  type="button"
                  onClick={() => setEmail(staticAccounts.teacher.email)}
                  className="rounded-md border border-[#dbe6df] bg-white px-3 py-2 text-left hover:border-[#5db7a7]"
                >
                  Teacher demo: {staticAccounts.teacher.email}
                </button>
              </div>

              <p className="mt-4 rounded-md bg-[#fff8e6] px-3 py-2 text-sm font-bold text-[#685d3d]">
                {message}
              </p>

              <button className="mt-6 w-full rounded-md bg-[#17211e] px-5 py-4 text-sm font-black text-white shadow-[4px_4px_0_#f2c75c] transition hover:-translate-y-0.5">
                Enter dashboard
              </button>

              <p className="mt-6 text-center text-sm font-semibold text-[#52605a]">
                Need a new preview account?{" "}
                <Link href="/register" className="font-black text-[#17211e] hover:underline">
                  Register by role
                </Link>
              </p>
            </form>
          </div>

          <p className="text-sm font-semibold text-[#7b8982]">
            Process-based insight for fairer academic evaluation.
          </p>
        </section>

        <aside className="hidden border-l border-[#dbe6df] bg-[#17211e] p-8 text-white lg:block">
          <div className="flex h-full flex-col justify-between rounded-lg border border-white/10 bg-[#20352f] p-8">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.18em] text-[#9ccfc5]">
                Account preview
              </p>
              <h2 className="mt-4 max-w-xl text-5xl font-black leading-tight">
                One login, two role-specific product journeys.
              </h2>
            </div>

            <div className="grid gap-4">
              {[
                ["Student", "Join classes, open assignments, write in the tracked editor."],
                ["Teacher", "Create classes, publish work, review replays and risk signals."],
              ].map(([role, copy]) => (
                <div key={role} className="rounded-lg border border-white/10 bg-white/10 p-5">
                  <p className="text-3xl font-black text-[#f2c75c]">{role}</p>
                  <p className="mt-2 text-sm font-bold leading-6 text-[#dce9e5]">{copy}</p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
