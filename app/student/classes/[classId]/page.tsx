import Link from "next/link";
import { getAssignmentsForClass, getClass } from "../../../lib/mock-data";

export default async function StudentClassPage({
  params,
}: {
  params: Promise<{ classId: string }>;
}) {
  const { classId } = await params;
  const classroom = getClass(classId);
  const classAssignments = getAssignmentsForClass(classId);

  if (!classroom) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#f7f9f5] p-6 text-[#17211e]">
        <div className="rounded-lg border border-[#dbe6df] bg-white p-8">
          <h1 className="text-3xl font-black">Class not found</h1>
          <Link href="/student/dashboard" className="mt-5 inline-block font-black underline">
            Back to dashboard
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f7f9f5] text-[#17211e]">
      <header className={`${classroom.color} text-white`}>
        <div className="mx-auto max-w-6xl px-6 py-8">
          <Link href="/student/dashboard" className="text-sm font-black text-white/75 hover:text-white">
            Back to dashboard
          </Link>
          <div className="mt-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.18em] text-white/65">
                {classroom.section}
              </p>
              <h1 className="mt-3 text-5xl font-black leading-tight">{classroom.name}</h1>
              <p className="mt-3 text-lg font-bold text-white/75">{classroom.teacher}</p>
            </div>
            <div className="rounded-lg bg-white/10 p-5">
              <p className="text-sm font-black text-white/70">Class code</p>
              <p className="mt-1 text-3xl font-black">{classroom.code}</p>
            </div>
          </div>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-8 lg:grid-cols-[1fr_320px]">
        <div className="space-y-5">
          <div className="rounded-lg border border-[#dbe6df] bg-white p-5 shadow-[0_16px_45px_rgba(23,33,30,0.06)]">
            <p className="text-sm font-black uppercase tracking-[0.16em] text-[#f27f4b]">
              Classroom stream
            </p>
            <h2 className="mt-2 text-2xl font-black">Assigned work</h2>
            <p className="mt-2 leading-7 text-[#52605a]">
              Open an assignment to read the faculty question, instructions,
              word limit, and continue into the ScriptFlow writing editor.
            </p>
          </div>

          {classAssignments.map((assignment) => (
            <Link
              key={assignment.id}
              href={`/student/classes/${classroom.id}/assignments/${assignment.id}`}
              className="block rounded-lg border border-[#dbe6df] bg-white p-5 shadow-[0_14px_40px_rgba(23,33,30,0.05)] transition hover:border-[#17211e]"
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div>
                  <p className="text-sm font-black text-[#5b8f84]">{assignment.type} assignment</p>
                  <h3 className="mt-2 text-2xl font-black">{assignment.title}</h3>
                  <p className="mt-3 max-w-2xl leading-7 text-[#52605a]">
                    {assignment.question}
                  </p>
                </div>
                <span className="rounded-md bg-[#17211e] px-4 py-3 text-center text-sm font-black text-white">
                  View assignment
                </span>
              </div>
              <div className="mt-5 grid gap-3 text-sm font-black text-[#52605a] sm:grid-cols-3">
                <span className="rounded-md bg-[#f7f9f5] p-3">Due {assignment.due}</span>
                <span className="rounded-md bg-[#f7f9f5] p-3">
                  {assignment.wordCount}/{assignment.wordLimit} words
                </span>
                <span className="rounded-md bg-[#f7f9f5] p-3">{assignment.status}</span>
              </div>
            </Link>
          ))}
        </div>

        <aside className="space-y-5">
          <div className="rounded-lg border border-[#dbe6df] bg-white p-5">
            <h2 className="text-xl font-black">Class details</h2>
            <div className="mt-4 space-y-3 text-sm font-bold text-[#52605a]">
              <p>Room: {classroom.room}</p>
              <p>Next meeting: {classroom.nextMeeting}</p>
              <p>Students: {classroom.students}</p>
              <p>Progress: {classroom.progress}%</p>
            </div>
          </div>

          <div className="rounded-lg border border-[#dbe6df] bg-[#fff8e6] p-5">
            <h2 className="text-xl font-black">Teacher note</h2>
            <p className="mt-3 leading-7 text-[#685d3d]">
              Keep your drafts inside ScriptFlow. The replay record helps show
              your effort, revision behavior, and authentic writing process.
            </p>
          </div>
        </aside>
      </section>
    </main>
  );
}
