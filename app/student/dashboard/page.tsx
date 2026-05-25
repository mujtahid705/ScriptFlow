import Link from "next/link";
import { assignments, staticAccounts, studentClasses } from "../../lib/mock-data";
import { StudentSidebar } from "../_components/student-sidebar";

export default function StudentDashboardPage() {
  return (
    <main className="min-h-screen bg-[#f7f9f5] text-[#17211e]">
      <div className="grid min-h-screen lg:grid-cols-[260px_1fr]">
        <StudentSidebar active="Dashboard" />

        <section className="px-5 py-6 lg:px-8">
          <header className="flex flex-col gap-4 border-b border-[#dbe6df] pb-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.18em] text-[#5b8f84]">
                Student dashboard
              </p>
              <h1 className="mt-2 text-4xl font-black">Welcome, {staticAccounts.student.name}</h1>
            </div>
            <Link
              href="/login"
              className="w-fit rounded-md border border-[#cfdcd4] bg-white px-4 py-3 text-sm font-black hover:border-[#17211e]"
            >
              Switch account
            </Link>
          </header>

          <div className="mt-6 grid gap-5 xl:grid-cols-[1fr_360px]">
            <div className="space-y-6">
              <section className="rounded-lg border border-[#dbe6df] bg-white p-5 shadow-[0_18px_50px_rgba(23,33,30,0.06)]">
                <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                  <div>
                    <p className="text-sm font-black uppercase tracking-[0.16em] text-[#f27f4b]">
                      Join class
                    </p>
                    <h2 className="mt-2 text-2xl font-black">Enter your teacher's class code</h2>
                  </div>
                  <form className="flex w-full gap-2 md:w-auto">
                    <input
                      defaultValue="WR204B"
                      className="min-w-0 flex-1 rounded-md border border-[#cfdcd4] bg-[#fbfcf8] px-4 py-3 text-sm font-black outline-none focus:border-[#5db7a7] focus:ring-4 focus:ring-[#5db7a7]/15 md:w-40"
                    />
                    <button
                      type="button"
                      className="rounded-md bg-[#17211e] px-5 py-3 text-sm font-black text-white shadow-[3px_3px_0_#f2c75c]"
                    >
                      Join
                    </button>
                  </form>
                </div>
              </section>

              <section>
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-2xl font-black">Your classes</h2>
                  <span className="text-sm font-bold text-[#52605a]">
                    {studentClasses.length} active
                  </span>
                </div>
                <div className="grid gap-5 md:grid-cols-2">
                  {studentClasses.map((classroom) => (
                    <Link
                      key={classroom.id}
                      href={`/student/classes/${classroom.id}`}
                      className="overflow-hidden rounded-lg border border-[#dbe6df] bg-white shadow-[0_18px_50px_rgba(23,33,30,0.06)] transition hover:-translate-y-1 hover:border-[#17211e]"
                    >
                      <div className={`${classroom.color} p-5 text-white`}>
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="text-sm font-bold text-white/75">{classroom.section}</p>
                            <h3 className="mt-2 text-2xl font-black">{classroom.name}</h3>
                          </div>
                          <span className="rounded-md bg-white/15 px-3 py-2 text-xs font-black">
                            {classroom.code}
                          </span>
                        </div>
                      </div>
                      <div className="p-5">
                        <p className="text-sm font-bold text-[#52605a]">{classroom.teacher}</p>
                        <div className="mt-5 h-2 rounded-sm bg-[#edf2ee]">
                          <div
                            className={`h-2 rounded-sm ${classroom.accent}`}
                            style={{ width: `${classroom.progress}%` }}
                          />
                        </div>
                        <div className="mt-4 flex justify-between text-sm font-black">
                          <span>{classroom.progress}% coursework</span>
                          <span>{classroom.nextMeeting}</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="mb-4 text-2xl font-black">Current assignments</h2>
                <div className="grid gap-4">
                  {assignments.map((assignment) => (
                    <Link
                      key={assignment.id}
                      href={`/student/classes/${assignment.classId}/assignments/${assignment.id}`}
                      className="grid gap-4 rounded-lg border border-[#dbe6df] bg-white p-5 shadow-[0_14px_40px_rgba(23,33,30,0.05)] transition hover:border-[#17211e] md:grid-cols-[1fr_auto]"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-xl font-black">{assignment.title}</h3>
                          <span className="rounded-md bg-[#eefaf7] px-2 py-1 text-xs font-black text-[#2d7368]">
                            {assignment.status}
                          </span>
                        </div>
                        <p className="mt-2 text-sm font-bold text-[#52605a]">
                          Due {assignment.due} · {assignment.wordCount}/{assignment.wordLimit} words
                        </p>
                      </div>
                      <span className="self-center rounded-md bg-[#17211e] px-4 py-3 text-center text-sm font-black text-white">
                        Open
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            </div>

            <aside className="space-y-5">
              <div className="rounded-lg border border-[#dbe6df] bg-[#17211e] p-5 text-white">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-[#9ccfc5]">
                  Writing record
                </p>
                <p className="mt-4 text-4xl font-black">1,284</p>
                <p className="mt-2 text-sm font-bold text-[#dce9e5]">
                  captured writing events this week
                </p>
              </div>

              <div className="rounded-lg border border-[#dbe6df] bg-white p-5">
                <h2 className="text-xl font-black">Notifications</h2>
                <div className="mt-4 space-y-3 text-sm font-bold text-[#52605a]">
                  <p className="rounded-md bg-[#fff8e6] p-3">
                    Research Methods Essay is due in 5 days.
                  </p>
                  <p className="rounded-md bg-[#eefaf7] p-3">
                    Feedback returned for your first reflection.
                  </p>
                  <p className="rounded-md bg-[#f0f2ff] p-3">
                    Group member Rafi edited Archive Analysis.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </section>
      </div>
    </main>
  );
}
