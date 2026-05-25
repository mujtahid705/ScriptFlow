import Link from "next/link";
import { assignments, studentClasses } from "../../lib/mock-data";
import { StudentSidebar } from "../_components/student-sidebar";

function classNameFor(classId: string) {
  return studentClasses.find((classroom) => classroom.id === classId)?.name ?? "Class";
}

export default function StudentAssignmentsPage() {
  return (
    <main className="min-h-screen bg-[#f7f9f5] text-[#17211e]">
      <div className="grid min-h-screen lg:grid-cols-[260px_1fr]">
        <StudentSidebar active="Assignments" />

        <section className="px-5 py-6 lg:px-8">
          <header className="border-b border-[#dbe6df] pb-6">
            <p className="text-sm font-black uppercase tracking-[0.18em] text-[#5b8f84]">
              Assignments
            </p>
            <h1 className="mt-2 text-4xl font-black">All writing tasks</h1>
            <p className="mt-3 max-w-2xl leading-7 text-[#52605a]">
              Track due dates, progress, writing replay capture, and submission
              status across all joined classes.
            </p>
          </header>

          <section className="mt-6 grid gap-4 md:grid-cols-4">
            {[
              ["Total", assignments.length],
              ["In progress", 1],
              ["Not started", 1],
              ["Group drafts", 1],
            ].map(([label, value]) => (
              <div key={label} className="rounded-lg border border-[#dbe6df] bg-white p-5">
                <p className="text-sm font-black text-[#52605a]">{label}</p>
                <p className="mt-3 text-4xl font-black">{value}</p>
              </div>
            ))}
          </section>

          <section className="mt-6 rounded-lg border border-[#dbe6df] bg-white shadow-[0_18px_55px_rgba(23,33,30,0.06)]">
            <div className="grid gap-3 border-b border-[#dbe6df] p-4 text-xs font-black uppercase tracking-[0.12em] text-[#7b8982] md:grid-cols-[1fr_150px_140px_160px]">
              <span>Assignment</span>
              <span>Due</span>
              <span>Progress</span>
              <span>Status</span>
            </div>

            {assignments.map((assignment) => (
              <Link
                key={assignment.id}
                href={`/student/classes/${assignment.classId}/assignments/${assignment.id}`}
                className="grid gap-3 border-b border-[#edf2ee] p-4 transition last:border-b-0 hover:bg-[#fbfcf8] md:grid-cols-[1fr_150px_140px_160px] md:items-center"
              >
                <div>
                  <p className="text-lg font-black">{assignment.title}</p>
                  <p className="mt-1 text-sm font-bold text-[#52605a]">
                    {classNameFor(assignment.classId)} · {assignment.type}
                  </p>
                </div>
                <p className="text-sm font-black">{assignment.due}</p>
                <div>
                  <p className="text-sm font-black">
                    {assignment.wordCount}/{assignment.wordLimit}
                  </p>
                  <div className="mt-2 h-2 rounded-sm bg-[#edf2ee]">
                    <div
                      className="h-2 rounded-sm bg-[#5db7a7]"
                      style={{
                        width: `${Math.min(100, (assignment.wordCount / assignment.wordLimit) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
                <span className="w-fit rounded-md bg-[#eefaf7] px-3 py-2 text-xs font-black text-[#2d7368]">
                  {assignment.status}
                </span>
              </Link>
            ))}
          </section>

          <section className="mt-6 grid gap-5 lg:grid-cols-3">
            {["Writing replay enabled", "Autosave every few seconds", "PDF export available"].map(
              (item) => (
                <div key={item} className="rounded-lg border border-[#dbe6df] bg-white p-5">
                  <div className="mb-4 h-2 rounded-sm bg-[#edf2ee]">
                    <div className="h-2 w-8/12 rounded-sm bg-[#f2c75c]" />
                  </div>
                  <p className="text-lg font-black">{item}</p>
                </div>
              ),
            )}
          </section>
        </section>
      </div>
    </main>
  );
}
