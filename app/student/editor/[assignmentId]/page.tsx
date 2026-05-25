import Link from "next/link";
import { getAssignment, getClass } from "../../../lib/mock-data";
import { RichTextEditor } from "./rich-text-editor";

export default async function StudentEditorPage({
  params,
}: {
  params: Promise<{ assignmentId: string }>;
}) {
  const { assignmentId } = await params;
  const assignment = getAssignment(assignmentId);
  const classroom = assignment ? getClass(assignment.classId) : undefined;

  if (!assignment || !classroom) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#f7f9f5] p-6 text-[#17211e]">
        <div className="rounded-lg border border-[#dbe6df] bg-white p-8">
          <h1 className="text-3xl font-black">Editor not found</h1>
          <Link href="/student/dashboard" className="mt-5 inline-block font-black underline">
            Back to dashboard
          </Link>
        </div>
      </main>
    );
  }

  return <RichTextEditor assignment={assignment} classroom={classroom} />;
}
