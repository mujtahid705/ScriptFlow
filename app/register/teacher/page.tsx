"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent } from "react";
import { staticAccounts } from "../../lib/mock-data";

export default function TeacherRegisterPage() {
  const router = useRouter();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push("/teacher/dashboard");
  }

  return (
    <main className="min-h-screen bg-[#f7f9f5] text-[#17211e]">
      <div className="grid min-h-screen lg:grid-cols-[1.05fr_0.95fr]">
        <section className="mx-auto flex w-full max-w-md flex-col justify-center px-6 py-10 lg:px-0">
          <Link href="/register" className="mb-10 text-sm font-black text-[#52605a] hover:text-[#17211e]">
            Back to role selection
          </Link>
          <p className="text-sm font-black uppercase tracking-[0.18em] text-[#5b8f84]">
            Create teacher account
          </p>
          <h1 className="mt-4 text-4xl font-black leading-tight">
            Set up your classroom review hub.
          </h1>
          <p className="mt-4 leading-7 text-[#52605a]">
            Create classes, share class codes, publish assignments, and review
            the writing replay behind every submission.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-8 rounded-lg border border-[#dbe6df] bg-white p-6 shadow-[0_20px_60px_rgba(23,33,30,0.08)]"
          >
            <label className="block">
              <span className="text-sm font-black text-[#26342f]">Full name</span>
              <input className="mt-2 w-full rounded-md border border-[#cfdcd4] bg-[#fbfcf8] px-4 py-3 text-sm font-semibold outline-none focus:border-[#5db7a7] focus:ring-4 focus:ring-[#5db7a7]/15" defaultValue="Dr. Nadia Hassan" />
            </label>

            <label className="mt-5 block">
              <span className="text-sm font-black text-[#26342f]">Institution email</span>
              <input
                type="email"
                defaultValue={staticAccounts.teacher.email}
                className="mt-2 w-full rounded-md border border-[#cfdcd4] bg-[#fbfcf8] px-4 py-3 text-sm font-semibold outline-none focus:border-[#5db7a7] focus:ring-4 focus:ring-[#5db7a7]/15"
              />
            </label>

            <label className="mt-5 block">
              <span className="text-sm font-black text-[#26342f]">Institution</span>
              <input
                defaultValue="Northbridge University"
                className="mt-2 w-full rounded-md border border-[#cfdcd4] bg-[#fbfcf8] px-4 py-3 text-sm font-semibold outline-none focus:border-[#5db7a7] focus:ring-4 focus:ring-[#5db7a7]/15"
              />
            </label>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm font-black text-[#26342f]">First class</span>
                <input className="mt-2 w-full rounded-md border border-[#cfdcd4] bg-[#fbfcf8] px-4 py-3 text-sm font-semibold outline-none focus:border-[#5db7a7] focus:ring-4 focus:ring-[#5db7a7]/15" defaultValue="Academic Writing 204" />
              </label>
              <label className="block">
                <span className="text-sm font-black text-[#26342f]">Section</span>
                <input className="mt-2 w-full rounded-md border border-[#cfdcd4] bg-[#fbfcf8] px-4 py-3 text-sm font-semibold outline-none focus:border-[#5db7a7] focus:ring-4 focus:ring-[#5db7a7]/15" defaultValue="B" />
              </label>
            </div>

            <button className="mt-6 w-full rounded-md bg-[#17211e] px-5 py-4 text-sm font-black text-white shadow-[4px_4px_0_#f2c75c] transition hover:-translate-y-0.5">
              Create teacher workspace
            </button>
          </form>
        </section>

        <aside className="hidden bg-[#17211e] p-8 text-white lg:block">
          <div className="flex h-full flex-col justify-between rounded-lg border border-white/10 bg-[#20352f] p-8">
            <Link href="/" className="flex w-fit items-center gap-3">
              <span className="grid size-10 place-items-center rounded-lg bg-white text-sm font-black text-[#17211e] shadow-[4px_4px_0_#f2c75c]">
                SF
              </span>
              <span className="text-xl font-black">ScriptFlow</span>
            </Link>
            <div>
              <p className="text-sm font-black uppercase tracking-[0.18em] text-[#9ccfc5]">
                Teacher tools
              </p>
              <h2 className="mt-4 text-5xl font-black leading-tight">
                From class code to replay review.
              </h2>
            </div>
            <div className="grid gap-3">
              {["Create class", "Publish assignment", "Replay writing", "Grade with feedback"].map(
                (step, index) => (
                  <div key={step} className="flex items-center gap-3 rounded-lg bg-white/10 p-4">
                    <span className="grid size-9 place-items-center rounded-md bg-[#f2c75c] text-sm font-black text-[#17211e]">
                      {index + 1}
                    </span>
                    <span className="font-black">{step}</span>
                  </div>
                ),
              )}
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
