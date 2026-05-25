import { staticAccounts } from "../../lib/mock-data";
import { StudentSidebar } from "../_components/student-sidebar";

const toggles = [
  "Show due date reminders",
  "Notify when feedback is returned",
  "Warn before submitting under word limit",
  "Sync drafts for offline recovery",
];

export default function StudentSettingsPage() {
  return (
    <main className="min-h-screen bg-[#f7f9f5] text-[#17211e]">
      <div className="grid min-h-screen lg:grid-cols-[260px_1fr]">
        <StudentSidebar active="Settings" />

        <section className="px-5 py-6 lg:px-8">
          <header className="border-b border-[#dbe6df] pb-6">
            <p className="text-sm font-black uppercase tracking-[0.18em] text-[#5b8f84]">
              Settings
            </p>
            <h1 className="mt-2 text-4xl font-black">Student account preferences</h1>
            <p className="mt-3 max-w-2xl leading-7 text-[#52605a]">
              Manage profile details, writing preferences, notification behavior,
              and local draft recovery settings for the static UI preview.
            </p>
          </header>

          <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_340px]">
            <section className="space-y-6">
              <form className="rounded-lg border border-[#dbe6df] bg-white p-5 shadow-[0_14px_40px_rgba(23,33,30,0.05)]">
                <h2 className="text-2xl font-black">Profile</h2>
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  <label className="block">
                    <span className="text-sm font-black text-[#26342f]">Full name</span>
                    <input
                      defaultValue={staticAccounts.student.name}
                      className="mt-2 w-full rounded-md border border-[#cfdcd4] bg-[#fbfcf8] px-4 py-3 text-sm font-semibold outline-none focus:border-[#5db7a7] focus:ring-4 focus:ring-[#5db7a7]/15"
                    />
                  </label>
                  <label className="block">
                    <span className="text-sm font-black text-[#26342f]">Email</span>
                    <input
                      defaultValue={staticAccounts.student.email}
                      className="mt-2 w-full rounded-md border border-[#cfdcd4] bg-[#fbfcf8] px-4 py-3 text-sm font-semibold outline-none focus:border-[#5db7a7] focus:ring-4 focus:ring-[#5db7a7]/15"
                    />
                  </label>
                </div>
                <button
                  type="button"
                  className="mt-5 rounded-md bg-[#17211e] px-5 py-3 text-sm font-black text-white shadow-[3px_3px_0_#f2c75c]"
                >
                  Save profile
                </button>
              </form>

              <section className="rounded-lg border border-[#dbe6df] bg-white p-5">
                <h2 className="text-2xl font-black">Writing preferences</h2>
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  <label className="block">
                    <span className="text-sm font-black text-[#26342f]">Default editor font</span>
                    <select className="mt-2 w-full rounded-md border border-[#cfdcd4] bg-[#fbfcf8] px-4 py-3 text-sm font-semibold outline-none focus:border-[#5db7a7] focus:ring-4 focus:ring-[#5db7a7]/15">
                      <option>Geist Sans</option>
                      <option>Serif draft</option>
                      <option>Monospace notes</option>
                    </select>
                  </label>
                  <label className="block">
                    <span className="text-sm font-black text-[#26342f]">Autosave interval</span>
                    <select className="mt-2 w-full rounded-md border border-[#cfdcd4] bg-[#fbfcf8] px-4 py-3 text-sm font-semibold outline-none focus:border-[#5db7a7] focus:ring-4 focus:ring-[#5db7a7]/15">
                      <option>Every 5 seconds</option>
                      <option>Every 15 seconds</option>
                      <option>Every 30 seconds</option>
                    </select>
                  </label>
                </div>
              </section>

              <section className="rounded-lg border border-[#dbe6df] bg-white p-5">
                <h2 className="text-2xl font-black">Notifications</h2>
                <div className="mt-5 space-y-3">
                  {toggles.map((toggle) => (
                    <label
                      key={toggle}
                      className="flex items-center justify-between rounded-md bg-[#f7f9f5] p-4 text-sm font-black"
                    >
                      <span>{toggle}</span>
                      <input type="checkbox" defaultChecked className="size-4 accent-[#17211e]" />
                    </label>
                  ))}
                </div>
              </section>
            </section>

            <aside className="space-y-5">
              <div className="rounded-lg border border-[#dbe6df] bg-[#17211e] p-5 text-white">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-[#9ccfc5]">
                  Draft recovery
                </p>
                <p className="mt-4 text-3xl font-black">IndexedDB ready</p>
                <p className="mt-3 text-sm font-bold leading-6 text-[#dce9e5]">
                  Static preview of the offline layer described in the writing
                  replay architecture.
                </p>
              </div>

              <div className="rounded-lg border border-[#dbe6df] bg-white p-5">
                <h2 className="text-xl font-black">Replay capture</h2>
                <div className="mt-4 space-y-3 text-sm font-bold text-[#52605a]">
                  <p className="rounded-md bg-[#eefaf7] p-3">Typing events enabled</p>
                  <p className="rounded-md bg-[#fff8e6] p-3">Paste markers enabled</p>
                  <p className="rounded-md bg-[#f0f2ff] p-3">Snapshot recovery enabled</p>
                </div>
              </div>
            </aside>
          </div>
        </section>
      </div>
    </main>
  );
}
