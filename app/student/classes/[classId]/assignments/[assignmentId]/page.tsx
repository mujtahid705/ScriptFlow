import Link from "next/link";
import { getAssignment, getClass } from "../../../../../lib/mock-data";

export default async function AssignmentDetailsPage({
  params,
}: {
  params: Promise<{ classId: string; assignmentId: string }>;
}) {
  const { classId, assignmentId } = await params;
  const classroom = getClass(classId);
  const assignment = getAssignment(assignmentId);

  if (!classroom || !assignment) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#f7f9f5] p-6 text-[#17211e]">
        <div className="rounded-lg border border-[#dbe6df] bg-white p-8">
          <h1 className="text-3xl font-black">Assignment not found</h1>
          <Link href="/student/dashboard" className="mt-5 inline-block font-black underline">
            Back to dashboard
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f7f9f5] text-[#17211e]">
      <section className="mx-auto max-w-6xl px-6 py-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <Link
            href={`/student/classes/${classroom.id}`}
            className="text-sm font-black text-[#52605a] hover:text-[#17211e]"
          >
            Back to {classroom.name}
          </Link>
          <Link
            href={`/student/editor/${assignment.id}`}
            className="rounded-md bg-[#17211e] px-5 py-3 text-sm font-black text-white shadow-[4px_4px_0_#f2c75c]"
          >
            Start writing
          </Link>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_340px]">
          <article className="rounded-lg border border-[#dbe6df] bg-white p-6 shadow-[0_18px_55px_rgba(23,33,30,0.07)]">
            <p className="text-sm font-black uppercase tracking-[0.18em] text-[#5b8f84]">
              {classroom.name}
            </p>
            <h1 className="mt-4 text-5xl font-black leading-tight">{assignment.title}</h1>
            <div className="mt-5 flex flex-wrap gap-2">
              {[assignment.status, assignment.type, `${assignment.wordLimit} word limit`, `Due ${assignment.due}`].map(
                (item) => (
                  <span key={item} className="rounded-md bg-[#f7f9f5] px-3 py-2 text-xs font-black text-[#52605a]">
                    {item}
                  </span>
                ),
              )}
            </div>

            <section className="mt-8 rounded-lg bg-[#f7f9f5] p-5">
              <p className="text-sm font-black uppercase tracking-[0.16em] text-[#f27f4b]">
                Faculty question
              </p>
              <p className="mt-3 text-2xl font-black leading-9">{assignment.question}</p>
            </section>

            <section className="mt-6">
              <h2 className="text-2xl font-black">Instructions</h2>
              <p className="mt-3 leading-8 text-[#52605a]">{assignment.instructions}</p>
            </section>

            <section className="mt-6">
              <h2 className="text-2xl font-black">Materials</h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {assignment.materials.map((material) => (
                  <div key={material} className="rounded-md border border-[#dbe6df] p-4 text-sm font-black">
                    {material}
                  </div>
                ))}
              </div>
            </section>
          </article>

          <aside className="space-y-5">
            <div className="rounded-lg border border-[#dbe6df] bg-white p-5">
              <h2 className="text-xl font-black">Submission status</h2>
              <div className="mt-4 h-2 rounded-sm bg-[#edf2ee]">
                <div
                  className="h-2 rounded-sm bg-[#5db7a7]"
                  style={{ width: `${Math.min(100, (assignment.wordCount / assignment.wordLimit) * 100)}%` }}
                />
              </div>
              <div className="mt-4 space-y-3 text-sm font-bold text-[#52605a]">
                <p>Words: {assignment.wordCount}/{assignment.wordLimit}</p>
                <p>Last edited: {assignment.lastEdited}</p>
                <p>Replay capture: Enabled</p>
                <p>PDF export: Enabled</p>
              </div>
            </div>

            <div className="rounded-lg border border-[#dbe6df] bg-[#17211e] p-5 text-white">
              <p className="text-sm font-black uppercase tracking-[0.16em] text-[#9ccfc5]">
                Recorded while writing
              </p>
              <div className="mt-4 grid gap-2 text-sm font-bold text-[#dce9e5]">
                <p>Insert and delete events</p>
                <p>Paste actions and long pauses</p>
                <p>Autosave snapshots</p>
                <p>Formatting and revision activity</p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
