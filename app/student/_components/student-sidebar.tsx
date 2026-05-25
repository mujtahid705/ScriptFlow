import Link from "next/link";

const navItems = [
  { label: "Dashboard", href: "/student/dashboard" },
  { label: "Classes", href: "/student/classes" },
  { label: "Assignments", href: "/student/assignments" },
  { label: "Feedback", href: "/student/feedback" },
  { label: "Settings", href: "/student/settings" },
];

export function StudentSidebar({ active }: { active: string }) {
  return (
    <aside className="hidden border-r border-[#dbe6df] bg-white p-6 lg:block">
      <Link href="/" className="flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-lg bg-[#17211e] text-sm font-black text-white shadow-[4px_4px_0_#f2c75c]">
          SF
        </span>
        <span className="text-xl font-black">ScriptFlow</span>
      </Link>

      <nav className="mt-10 space-y-2 text-sm font-black text-[#52605a]">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`block rounded-md px-3 py-3 ${
              item.label === active ? "bg-[#17211e] text-white" : "hover:bg-[#f7f9f5]"
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="mt-10 rounded-lg bg-[#f7f9f5] p-4">
        <p className="text-xs font-black uppercase tracking-[0.16em] text-[#5b8f84]">
          Demo account
        </p>
        <p className="mt-2 text-sm font-black">student@test.com</p>
        <p className="mt-1 text-xs font-bold text-[#7b8982]">Any password works</p>
      </div>
    </aside>
  );
}
