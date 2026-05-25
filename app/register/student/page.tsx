"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent } from "react";
import { staticAccounts } from "../../lib/mock-data";

export default function StudentRegisterPage() {
  const router = useRouter();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push("/student/dashboard");
  }

  return (
    <main className="min-h-screen bg-[#f7f9f5] text-[#17211e]">
      <div className="grid min-h-screen lg:grid-cols-[0.9fr_1.1fr]">
        <aside className="hidden border-r border-[#dbe6df] bg-white p-8 lg:block">
          <div className="flex h-full flex-col justify-between rounded-lg border border-[#dbe6df] bg-[#fbfcf8] p-8">
            <Link href="/" className="flex w-fit items-center gap-3">
              <span className="grid size-10 place-items-center rounded-lg bg-[#17211e] text-sm font-black text-white shadow-[4px_4px_0_#f2c75c]">
                SF
              </span>
              <span className="text-xl font-black">ScriptFlow</span>
            </Link>
            <div>
              <p className="text-sm font-black uppercase tracking-[0.18em] text-[#5b8f84]">
                Student setup
              </p>
              <h1 className="mt-4 text-5xl font-black leading-tight">
                Join classes and begin tracked writing.
              </h1>
              <p className="mt-5 leading-7 text-[#52605a]">
                Students can enter a class code, browse assignments, open the
                teacher prompt, and write in a replay-enabled document editor.
              </p>
            </div>
            <div className="rounded-lg bg-[#17211e] p-5 text-white">
              <p className="text-sm font-black text-[#f2c75c]">Static student login</p>
              <p className="mt-2 text-2xl font-black">{staticAccounts.student.email}</p>
            </div>
          </div>
        </aside>

        <section className="mx-auto flex w-full max-w-md flex-col justify-center px-6 py-10 lg:px-0">
          <Link href="/register" className="mb-10 text-sm font-black text-[#52605a] hover:text-[#17211e]">
            Back to role selection
          </Link>
          <p className="text-sm font-black uppercase tracking-[0.18em] text-[#5b8f84]">
            Create student account
          </p>
          <h2 className="mt-4 text-4xl font-black leading-tight">
            Build your assignment workspace.
          </h2>

          <form
            onSubmit={handleSubmit}
            className="mt-8 rounded-lg border border-[#dbe6df] bg-white p-6 shadow-[0_20px_60px_rgba(23,33,30,0.08)]"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm font-black text-[#26342f]">First name</span>
                <input className="mt-2 w-full rounded-md border border-[#cfdcd4] bg-[#fbfcf8] px-4 py-3 text-sm font-semibold outline-none focus:border-[#5db7a7] focus:ring-4 focus:ring-[#5db7a7]/15" defaultValue="Amina" />
              </label>
              <label className="block">
                <span className="text-sm font-black text-[#26342f]">Last name</span>
                <input className="mt-2 w-full rounded-md border border-[#cfdcd4] bg-[#fbfcf8] px-4 py-3 text-sm font-semibold outline-none focus:border-[#5db7a7] focus:ring-4 focus:ring-[#5db7a7]/15" defaultValue="Rahman" />
              </label>
            </div>

            <label className="mt-5 block">
              <span className="text-sm font-black text-[#26342f]">Student email</span>
              <input
                type="email"
                defaultValue={staticAccounts.student.email}
                className="mt-2 w-full rounded-md border border-[#cfdcd4] bg-[#fbfcf8] px-4 py-3 text-sm font-semibold outline-none focus:border-[#5db7a7] focus:ring-4 focus:ring-[#5db7a7]/15"
              />
            </label>

            <label className="mt-5 block">
              <span className="text-sm font-black text-[#26342f]">Class code</span>
              <input
                defaultValue="WR204B"
                className="mt-2 w-full rounded-md border border-[#cfdcd4] bg-[#fbfcf8] px-4 py-3 text-sm font-semibold outline-none focus:border-[#5db7a7] focus:ring-4 focus:ring-[#5db7a7]/15"
              />
            </label>

            <label className="mt-5 block">
              <span className="text-sm font-black text-[#26342f]">Password</span>
              <input
                type="password"
                placeholder="Any password for this preview"
                className="mt-2 w-full rounded-md border border-[#cfdcd4] bg-[#fbfcf8] px-4 py-3 text-sm font-semibold outline-none focus:border-[#5db7a7] focus:ring-4 focus:ring-[#5db7a7]/15"
              />
            </label>

            <button className="mt-6 w-full rounded-md bg-[#17211e] px-5 py-4 text-sm font-black text-white shadow-[4px_4px_0_#f2c75c] transition hover:-translate-y-0.5">
              Create student workspace
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
