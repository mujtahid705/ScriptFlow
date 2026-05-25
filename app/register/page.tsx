import Link from "next/link";

const roles = [
  {
    href: "/register/student",
    eyebrow: "Student account",
    title: "Join classes and write assignments",
    copy: "Use class codes, view classroom work, open assignment prompts, write inside the tracked editor, and receive feedback.",
    stats: ["Classroom feed", "Writing editor", "Feedback"],
  },
  {
    href: "/register/teacher",
    eyebrow: "Teacher account",
    title: "Create classes and review process",
    copy: "Publish assignments, monitor submissions, replay writing events, inspect contribution data, and return grades.",
    stats: ["Class codes", "Replay review", "Rubrics"],
  },
];

export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-[#f7f9f5] text-[#17211e]">
      <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-8 lg:px-8">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex w-fit items-center gap-3">
            <span className="grid size-10 place-items-center rounded-lg bg-[#17211e] text-sm font-black text-white shadow-[4px_4px_0_#f2c75c]">
              SF
            </span>
            <span className="text-xl font-black">ScriptFlow</span>
          </Link>
          <Link href="/login" className="text-sm font-black hover:underline">
            Login
          </Link>
        </div>

        <div className="flex flex-1 flex-col justify-center py-14">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-[#5b8f84]">
            Registration flow
          </p>
          <h1 className="mt-4 max-w-3xl text-5xl font-black leading-tight sm:text-6xl">
            Start with the workspace you need.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[#52605a]">
            ScriptFlow separates student writing workflows from teacher review
            workflows so each role gets the right dashboard from the first screen.
          </p>

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {roles.map((role) => (
              <Link
                key={role.href}
                href={role.href}
                className="group rounded-lg border border-[#dbe6df] bg-white p-6 shadow-[0_20px_60px_rgba(23,33,30,0.07)] transition hover:-translate-y-1 hover:border-[#17211e]"
              >
                <p className="text-sm font-black uppercase tracking-[0.16em] text-[#f27f4b]">
                  {role.eyebrow}
                </p>
                <h2 className="mt-4 text-3xl font-black leading-tight">{role.title}</h2>
                <p className="mt-4 leading-7 text-[#52605a]">{role.copy}</p>
                <div className="mt-8 flex flex-wrap gap-2">
                  {role.stats.map((stat) => (
                    <span
                      key={stat}
                      className="rounded-md bg-[#f7f9f5] px-3 py-2 text-xs font-black text-[#52605a]"
                    >
                      {stat}
                    </span>
                  ))}
                </div>
                <div className="mt-8 inline-flex rounded-md bg-[#17211e] px-5 py-3 text-sm font-black text-white shadow-[4px_4px_0_#f2c75c]">
                  Continue
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
