import Link from "next/link";
import { assignments, studentClasses } from "../../lib/mock-data";
import { StudentSidebar } from "../_components/student-sidebar";

export default function StudentClassesPage() {
  return (
    <main className="min-h-screen bg-[#f7f9f5] text-[#17211e]">
      <div className="grid min-h-screen lg:grid-cols-[260px_1fr]">
        <StudentSidebar active="Classes" />

        <section className="px-5 py-6 lg:px-8">
          <header className="flex flex-col gap-4 border-b border-[#dbe6df] pb-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.18em] text-[#5b8f84]">
                Classes
              </p>
              <h1 className="mt-2 text-4xl font-black">Your classroom stream</h1>
              <p className="mt-3 max-w-2xl leading-7 text-[#52605a]">
                Join class spaces, see teacher announcements, and open assigned
                writing work from one Google Classroom-style hub.
              </p>
            </div>
            <form className="flex w-full gap-2 md:w-auto">
              <input
                defaultValue="WR204B"
                className="min-w-0 flex-1 rounded-md border border-[#cfdcd4] bg-white px-4 py-3 text-sm font-black outline-none focus:border-[#5db7a7] focus:ring-4 focus:ring-[#5db7a7]/15 md:w-40"
              />
              <button
                type="button"
                className="rounded-md bg-[#17211e] px-5 py-3 text-sm font-black text-white shadow-[3px_3px_0_#f2c75c]"
              >
                Join class
              </button>
            </form>
          </header>

          <div className="mt-6 grid gap-5 xl:grid-cols-[1fr_340px]">
            <section className="grid gap-5 md:grid-cols-2">
              {studentClasses.map((classroom) => {
                const classAssignments = assignments.filter(
                  (assignment) => assignment.classId === classroom.id,
                );

                return (
                  <Link
                    key={classroom.id}
                    href={`/student/classes/${classroom.id}`}
                    className="overflow-hidden rounded-lg border border-[#dbe6df] bg-white shadow-[0_18px_50px_rgba(23,33,30,0.06)] transition hover:-translate-y-1 hover:border-[#17211e]"
                  >
                    <div className={`${classroom.color} p-5 text-white`}>
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-sm font-bold text-white/75">{classroom.section}</p>
                          <h2 className="mt-2 text-2xl font-black">{classroom.name}</h2>
                        </div>
                        <span className="rounded-md bg-white/15 px-3 py-2 text-xs font-black">
                          {classroom.code}
                        </span>
                      </div>
                    </div>

                    <div className="p-5">
                      <p className="text-sm font-bold text-[#52605a]">{classroom.teacher}</p>
                      <div className="mt-5 grid grid-cols-3 gap-2 text-center text-xs font-black text-[#52605a]">
                        <div className="rounded-md bg-[#f7f9f5] p-3">
                          <p className="text-xl text-[#17211e]">{classAssignments.length}</p>
                          Assignments
                        </div>
                        <div className="rounded-md bg-[#f7f9f5] p-3">
                          <p className="text-xl text-[#17211e]">{classroom.students}</p>
                          Students
                        </div>
                        <div className="rounded-md bg-[#f7f9f5] p-3">
                          <p className="text-xl text-[#17211e]">{classroom.progress}%</p>
                          Progress
                        </div>
                      </div>
                      <p className="mt-4 text-sm font-black text-[#52605a]">
                        Next meeting: {classroom.nextMeeting}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </section>

            <aside className="space-y-5">
              <div className="rounded-lg border border-[#dbe6df] bg-[#17211e] p-5 text-white">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-[#9ccfc5]">
                  Classroom model
                </p>
                <p className="mt-4 text-3xl font-black">2 active classes</p>
                <p className="mt-3 text-sm font-bold leading-6 text-[#dce9e5]">
                  Each class contains assignments, prompts, writing sessions,
                  submissions, feedback, and replay records.
                </p>
              </div>

              <div className="rounded-lg border border-[#dbe6df] bg-white p-5">
                <h2 className="text-xl font-black">Recent class activity</h2>
                <div className="mt-4 space-y-3 text-sm font-bold text-[#52605a]">
                  <p className="rounded-md bg-[#fff8e6] p-3">
                    Dr. Nadia posted a citation reminder.
                  </p>
                  <p className="rounded-md bg-[#eefaf7] p-3">
                    Modern History group draft was updated.
                  </p>
                  <p className="rounded-md bg-[#f0f2ff] p-3">
                    New material added to Academic Writing 204.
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
