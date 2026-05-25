import Link from "next/link";
import { assignments } from "../../lib/mock-data";
import { StudentSidebar } from "../_components/student-sidebar";

const feedbackItems = [
  {
    title: "Opening reflection",
    className: "Academic Writing 204",
    grade: "18/20",
    teacher: "Dr. Nadia Hassan",
    summary:
      "Strong structure and clear source framing. Revise the final paragraph to make your claim more precise.",
    returned: "May 20, 2026",
  },
  {
    title: "Archive source notes",
    className: "Modern History Seminar",
    grade: "Pending",
    teacher: "Prof. Rafiq Karim",
    summary:
      "Feedback draft is available. Your group contribution is visible and balanced across the source notes.",
    returned: "In review",
  },
];

export default function StudentFeedbackPage() {
  return (
    <main className="min-h-screen bg-[#f7f9f5] text-[#17211e]">
      <div className="grid min-h-screen lg:grid-cols-[260px_1fr]">
        <StudentSidebar active="Feedback" />

        <section className="px-5 py-6 lg:px-8">
          <header className="border-b border-[#dbe6df] pb-6">
            <p className="text-sm font-black uppercase tracking-[0.18em] text-[#5b8f84]">
              Feedback
            </p>
            <h1 className="mt-2 text-4xl font-black">Returned work and comments</h1>
            <p className="mt-3 max-w-2xl leading-7 text-[#52605a]">
              Review teacher comments, grades, and process notes connected to
              your writing replay and final submission.
            </p>
          </header>

          <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_340px]">
            <section className="space-y-4">
              {feedbackItems.map((item) => (
                <article
                  key={item.title}
                  className="rounded-lg border border-[#dbe6df] bg-white p-5 shadow-[0_14px_40px_rgba(23,33,30,0.05)]"
                >
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div>
                      <p className="text-sm font-black text-[#5b8f84]">{item.className}</p>
                      <h2 className="mt-2 text-2xl font-black">{item.title}</h2>
                      <p className="mt-3 max-w-2xl leading-7 text-[#52605a]">{item.summary}</p>
                    </div>
                    <div className="rounded-lg bg-[#f7f9f5] p-4 text-center">
                      <p className="text-xs font-black text-[#52605a]">Grade</p>
                      <p className="mt-1 text-2xl font-black">{item.grade}</p>
                    </div>
                  </div>
                  <div className="mt-5 grid gap-3 text-sm font-black text-[#52605a] sm:grid-cols-3">
                    <span className="rounded-md bg-[#f7f9f5] p-3">{item.teacher}</span>
                    <span className="rounded-md bg-[#f7f9f5] p-3">Returned: {item.returned}</span>
                    <button
                      type="button"
                      className="rounded-md bg-[#17211e] p-3 text-sm font-black text-white"
                    >
                      View comments
                    </button>
                  </div>
                </article>
              ))}
            </section>

            <aside className="space-y-5">
              <div className="rounded-lg border border-[#dbe6df] bg-[#17211e] p-5 text-white">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-[#9ccfc5]">
                  Feedback status
                </p>
                <p className="mt-4 text-4xl font-black">2</p>
                <p className="mt-2 text-sm font-bold text-[#dce9e5]">
                  returned or pending feedback threads
                </p>
              </div>

              <div className="rounded-lg border border-[#dbe6df] bg-white p-5">
                <h2 className="text-xl font-black">Upcoming review</h2>
                <p className="mt-3 leading-7 text-[#52605a]">
                  {assignments[0].title} will show inline comments, rubric
                  scores, and any teacher notes after submission review.
                </p>
                <Link
                  href={`/student/classes/${assignments[0].classId}/assignments/${assignments[0].id}`}
                  className="mt-5 inline-flex rounded-md bg-[#17211e] px-4 py-3 text-sm font-black text-white"
                >
                  Open assignment
                </Link>
              </div>
            </aside>
          </div>
        </section>
      </div>
    </main>
  );
}
