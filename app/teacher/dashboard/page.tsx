import Link from "next/link";
import { staticAccounts, submissionSignals, teacherClasses } from "../../lib/mock-data";

const stats = [
  ["Active classes", "3"],
  ["Active assignments", "6"],
  ["Pending reviews", "24"],
  ["High risk submissions", "4"],
];

export default function TeacherDashboardPage() {
  return (
    <main className="min-h-screen bg-[#f7f9f5] text-[#17211e]">
      <div className="grid min-h-screen lg:grid-cols-[270px_1fr]">
        <aside className="hidden border-r border-[#dbe6df] bg-[#17211e] p-6 text-white lg:block">
          <Link href="/" className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-lg bg-white text-sm font-black text-[#17211e] shadow-[4px_4px_0_#f2c75c]">
              SF
            </span>
            <span className="text-xl font-black">ScriptFlow</span>
          </Link>

          <nav className="mt-10 space-y-2 text-sm font-black text-[#dce9e5]">
            {["Dashboard", "Classes", "Assignments", "Submissions", "Reports", "Settings"].map(
              (item) => (
                <a
                  key={item}
                  href="#"
                  className={`block rounded-md px-3 py-3 ${item === "Dashboard" ? "bg-white text-[#17211e]" : "hover:bg-white/10"}`}
                >
                  {item}
                </a>
              ),
            )}
          </nav>
        </aside>

        <section className="px-5 py-6 lg:px-8">
          <header className="flex flex-col gap-4 border-b border-[#dbe6df] pb-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.18em] text-[#5b8f84]">
                Teacher dashboard
              </p>
              <h1 className="mt-2 text-4xl font-black">Good morning, {staticAccounts.teacher.name}</h1>
            </div>
            <div className="flex flex-wrap gap-2">
              <button className="rounded-md border border-[#cfdcd4] bg-white px-4 py-3 text-sm font-black hover:border-[#17211e]">
                Create class
              </button>
              <button className="rounded-md bg-[#17211e] px-4 py-3 text-sm font-black text-white shadow-[3px_3px_0_#f2c75c]">
                Create assignment
              </button>
            </div>
          </header>

          <section className="mt-6 grid gap-4 md:grid-cols-4">
            {stats.map(([label, value]) => (
              <div key={label} className="rounded-lg border border-[#dbe6df] bg-white p-5">
                <p className="text-sm font-black text-[#52605a]">{label}</p>
                <p className="mt-3 text-4xl font-black">{value}</p>
              </div>
            ))}
          </section>

          <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_380px]">
            <div className="space-y-6">
              <section>
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-2xl font-black">Classes</h2>
                  <span className="text-sm font-bold text-[#52605a]">Share codes with students</span>
                </div>
                <div className="grid gap-4 lg:grid-cols-3">
                  {teacherClasses.map((classroom) => (
                    <article key={classroom.id} className="rounded-lg border border-[#dbe6df] bg-white p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-sm font-black text-[#5b8f84]">{classroom.section}</p>
                          <h3 className="mt-2 text-xl font-black">{classroom.name}</h3>
                        </div>
                        <span className="rounded-md bg-[#fff8e6] px-3 py-2 text-xs font-black text-[#685d3d]">
                          {classroom.code}
                        </span>
                      </div>
                      <div className="mt-5 grid grid-cols-3 gap-2 text-center text-xs font-black text-[#52605a]">
                        <div className="rounded-md bg-[#f7f9f5] p-2">
                          <p className="text-lg text-[#17211e]">{classroom.students}</p>
                          Students
                        </div>
                        <div className="rounded-md bg-[#f7f9f5] p-2">
                          <p className="text-lg text-[#17211e]">{classroom.activeAssignments}</p>
                          Active
                        </div>
                        <div className="rounded-md bg-[#f7f9f5] p-2">
                          <p className="text-lg text-[#17211e]">{classroom.pendingReviews}</p>
                          Reviews
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              <section className="rounded-lg border border-[#dbe6df] bg-white p-5">
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-sm font-black uppercase tracking-[0.16em] text-[#f27f4b]">
                      Submission review
                    </p>
                    <h2 className="mt-2 text-2xl font-black">Process risk queue</h2>
                  </div>
                  <button className="rounded-md bg-[#17211e] px-4 py-3 text-sm font-black text-white">
                    Open review queue
                  </button>
                </div>

                <div className="mt-5 overflow-hidden rounded-lg border border-[#dbe6df]">
                  {submissionSignals.map((submission) => (
                    <div
                      key={`${submission.student}-${submission.assignment}`}
                      className="grid gap-3 border-b border-[#dbe6df] bg-white p-4 last:border-b-0 md:grid-cols-[1fr_130px_130px_150px]"
                    >
                      <div>
                        <p className="font-black">{submission.student}</p>
                        <p className="mt-1 text-sm font-bold text-[#52605a]">{submission.assignment}</p>
                      </div>
                      <p className="text-sm font-black">{submission.replay}</p>
                      <p className="text-sm font-black text-[#f27f4b]">{submission.paste}</p>
                      <span className="rounded-md bg-[#f7f9f5] px-3 py-2 text-center text-xs font-black">
                        {submission.risk} risk
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <aside className="space-y-5">
              <div className="rounded-lg border border-[#dbe6df] bg-[#17211e] p-5 text-white">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-[#9ccfc5]">
                  Replay sample
                </p>
                <h2 className="mt-3 text-2xl font-black">Research Methods Essay</h2>
                <div className="mt-5 space-y-4">
                  {[
                    ["Typed intro", "w-7/12", "bg-[#5db7a7]"],
                    ["Large paste marker", "w-10/12", "bg-[#f59f6b]"],
                    ["Revised claim", "w-8/12", "bg-[#7784d8]"],
                  ].map(([label, width, color]) => (
                    <div key={label}>
                      <div className="h-3 rounded-sm bg-white/15">
                        <div className={`h-3 rounded-sm ${width} ${color}`} />
                      </div>
                      <p className="mt-2 text-sm font-bold text-[#dce9e5]">{label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-lg border border-[#dbe6df] bg-white p-5">
                <h2 className="text-xl font-black">Assignment settings</h2>
                <div className="mt-4 space-y-3 text-sm font-bold text-[#52605a]">
                  {["Enable writing replay", "Enable contribution analysis", "Allow PDF export", "Batch sync events"].map(
                    (setting) => (
                      <label key={setting} className="flex items-center justify-between rounded-md bg-[#f7f9f5] p-3">
                        <span>{setting}</span>
                        <input type="checkbox" defaultChecked className="size-4 accent-[#17211e]" />
                      </label>
                    ),
                  )}
                </div>
              </div>

              <Link
                href="/student/dashboard"
                className="block rounded-lg border border-[#dbe6df] bg-[#fff8e6] p-5 font-black text-[#685d3d]"
              >
                Preview student dashboard
              </Link>
            </aside>
          </div>
        </section>
      </div>
    </main>
  );
}
