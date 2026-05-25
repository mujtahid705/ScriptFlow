import Link from "next/link";

const insights = [
  { label: "Paste activity", value: "3 events", tone: "border-[#f59f6b] bg-[#fff5ed]" },
  { label: "Writing time", value: "2h 18m", tone: "border-[#5db7a7] bg-[#eefaf7]" },
  { label: "Revision depth", value: "84%", tone: "border-[#7784d8] bg-[#f0f2ff]" },
];

const features = [
  {
    title: "Replay the writing journey",
    description:
      "Review typing, deletions, pauses, and pasted text on a clear timeline instead of guessing from the final document.",
  },
  {
    title: "Understand real effort",
    description:
      "Spot revision habits, sustained drafting, and meaningful edits so authentic work has visible evidence behind it.",
  },
  {
    title: "Measure group contribution",
    description:
      "See who wrote, edited, and supported each section of a shared assignment with contribution-aware review tools.",
  },
];

const timeline = [
  { time: "09:14", copy: "Student starts outline", width: "w-6/12", color: "bg-[#5db7a7]" },
  { time: "09:42", copy: "Large paste flagged", width: "w-10/12", color: "bg-[#f59f6b]" },
  { time: "10:08", copy: "Paragraph revised", width: "w-8/12", color: "bg-[#7784d8]" },
  { time: "10:37", copy: "Final reflection added", width: "w-11/12", color: "bg-[#20352f]" },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f9f5] text-[#17211e]">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-lg bg-[#17211e] text-sm font-black text-white shadow-[4px_4px_0_#f2c75c]">
            SF
          </span>
          <span className="text-xl font-black">ScriptFlow</span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-semibold text-[#52605a] md:flex">
          <a href="#features" className="transition hover:text-[#17211e]">
            Features
          </a>
          <a href="#workflow" className="transition hover:text-[#17211e]">
            Workflow
          </a>
          <a href="#review" className="transition hover:text-[#17211e]">
            Review
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden rounded-md px-4 py-2 text-sm font-bold text-[#17211e] transition hover:bg-white sm:block"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="rounded-md bg-[#17211e] px-4 py-2 text-sm font-bold text-white shadow-[3px_3px_0_#f2c75c] transition hover:-translate-y-0.5"
          >
            Register
          </Link>
        </div>
      </header>

      <section className="mx-auto grid w-full max-w-7xl items-center gap-12 px-6 pb-16 pt-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:pb-24">
        <div>
          <div className="mb-6 inline-flex items-center gap-3 rounded-md border border-[#d8e1da] bg-white px-3 py-2 text-sm font-bold text-[#52605a] shadow-[0_8px_30px_rgba(23,33,30,0.06)]">
            <span className="size-2 rounded-full bg-[#5db7a7]" />
            Academic writing integrity, process first
          </div>

          <h1 className="max-w-3xl text-5xl font-black leading-[1.02] text-[#17211e] sm:text-6xl lg:text-7xl">
            See how every assignment was created.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#52605a]">
            ScriptFlow helps educators evaluate effort, authenticity, and group
            contribution by replaying the writing process behind each submitted
            document.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/register"
              className="rounded-md bg-[#17211e] px-6 py-4 text-center text-sm font-black text-white shadow-[4px_4px_0_#f2c75c] transition hover:-translate-y-0.5"
            >
              Start reviewing
            </Link>
            <Link
              href="/login"
              className="rounded-md border border-[#cbd8d0] bg-white px-6 py-4 text-center text-sm font-black text-[#17211e] transition hover:border-[#17211e]"
            >
              Login to dashboard
            </Link>
          </div>

          <div className="mt-10 grid max-w-xl grid-cols-3 gap-3">
            {insights.map((item) => (
              <div
                key={item.label}
                className={`rounded-lg border p-4 shadow-[0_12px_35px_rgba(23,33,30,0.06)] ${item.tone}`}
              >
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#607069]">
                  {item.label}
                </p>
                <p className="mt-2 text-lg font-black text-[#17211e]">{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div
          id="review"
          className="relative rounded-lg border border-[#d7e1da] bg-white p-3 shadow-[0_28px_80px_rgba(23,33,30,0.14)]"
        >
          <div className="rounded-md border border-[#e4ebe6] bg-[#fbfcf8]">
            <div className="flex items-center justify-between border-b border-[#e4ebe6] px-4 py-3">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.18em] text-[#7d8b84]">
                  Assignment Replay
                </p>
                <h2 className="mt-1 text-lg font-black">Research Methods Essay</h2>
              </div>
              <div className="rounded-md bg-[#17211e] px-3 py-2 text-xs font-black text-white">
                Live review
              </div>
            </div>

            <div className="grid gap-4 p-4 lg:grid-cols-[1.25fr_0.75fr]">
              <div className="rounded-lg border border-[#dce5df] bg-white p-5">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-black">Writing timeline</p>
                    <p className="text-xs font-semibold text-[#748079]">
                      184 captured changes
                    </p>
                  </div>
                  <button className="rounded-md border border-[#d7e1da] px-3 py-2 text-xs font-black">
                    Replay
                  </button>
                </div>

                <div className="space-y-5">
                  {timeline.map((event) => (
                    <div key={event.time} className="grid grid-cols-[52px_1fr] gap-3">
                      <span className="text-xs font-black text-[#7d8b84]">
                        {event.time}
                      </span>
                      <div>
                        <div className="h-3 rounded-sm bg-[#edf2ee]">
                          <div className={`h-3 rounded-sm ${event.width} ${event.color}`} />
                        </div>
                        <p className="mt-2 text-sm font-bold text-[#26342f]">{event.copy}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-lg bg-[#17211e] p-4 text-white">
                  <p className="text-xs font-black uppercase tracking-[0.16em] text-[#9ccfc5]">
                    Current signal
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#dce9e5]">
                    Draft shows sustained revisions with one unusual paste spike.
                    Teacher review recommended before final grading.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="rounded-lg border border-[#dce5df] bg-white p-5">
                  <p className="text-sm font-black">Contribution</p>
                  <div className="mt-4 space-y-4">
                    {[
                      ["Amina", "62%", "bg-[#5db7a7]"],
                      ["Rafi", "28%", "bg-[#7784d8]"],
                      ["Nora", "10%", "bg-[#f59f6b]"],
                    ].map(([name, value, color]) => (
                      <div key={name}>
                        <div className="mb-1 flex justify-between text-xs font-black">
                          <span>{name}</span>
                          <span>{value}</span>
                        </div>
                        <div className="h-2 rounded-sm bg-[#edf2ee]">
                          <div className={`h-2 rounded-sm ${color}`} style={{ width: value }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-lg border border-[#dce5df] bg-[#fff8e6] p-5">
                  <p className="text-sm font-black">Teacher note</p>
                  <p className="mt-2 text-sm leading-6 text-[#685d3d]">
                    Ask student to explain the pasted source section and compare
                    against earlier draft activity.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="border-y border-[#dfe8e2] bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-5 px-6 lg:grid-cols-3 lg:px-8">
          {features.map((feature, index) => (
            <article key={feature.title} className="rounded-lg border border-[#dfe8e2] p-6">
              <span className="text-sm font-black text-[#f27f4b]">
                0{index + 1}
              </span>
              <h3 className="mt-4 text-2xl font-black text-[#17211e]">
                {feature.title}
              </h3>
              <p className="mt-3 leading-7 text-[#52605a]">{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="workflow" className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[0.75fr_1.25fr] lg:px-8">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.18em] text-[#5b8f84]">
            From submission to insight
          </p>
          <h2 className="mt-4 text-4xl font-black text-[#17211e]">
            A review flow built for real classrooms.
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {["Students write inside ScriptFlow", "Activity becomes a replayable record", "Teachers grade with process context"].map(
            (step, index) => (
              <div key={step} className="rounded-lg bg-[#17211e] p-5 text-white">
                <span className="text-sm font-black text-[#f2c75c]">Step {index + 1}</span>
                <p className="mt-4 text-xl font-black leading-7">{step}</p>
              </div>
            ),
          )}
        </div>
      </section>
    </main>
  );
}
