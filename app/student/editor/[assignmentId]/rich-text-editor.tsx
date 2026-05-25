"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

type EditorAssignment = {
  id: string;
  classId: string;
  title: string;
  question: string;
  wordLimit: number;
  wordCount: number;
};

type EditorClassroom = {
  name: string;
};

type ReplayEvent = {
  id: string;
  type: string;
  detail: string;
  time: string;
};

const initialDocument = `
  <h1>Introduction</h1>
  <p>Qualitative and quantitative research methods can work together because they answer different kinds of questions. Quantitative data can show patterns across a larger group, while qualitative evidence can explain why those patterns may exist.</p>
  <p>In this essay, I will compare how both methods strengthen academic arguments when they are used with clear research questions, reliable sources, and careful interpretation.</p>
  <h2>Body paragraph draft</h2>
  <p>One benefit of combining both methods is that numerical evidence can establish scale. For example, survey data can show how often students use AI tools, but interview responses can reveal the reasons behind that behavior.</p>
`;

const startingEvents: ReplayEvent[] = [
  { id: "event-1", type: "Insert", detail: "32 typed words", time: "09:14" },
  { id: "event-2", type: "Pause", detail: "4 min thinking break", time: "09:28" },
  { id: "event-3", type: "Paste", detail: "Source quote added", time: "09:42" },
  { id: "event-4", type: "Delete", detail: "Removed weak claim", time: "10:08" },
];

const formatButtons = [
  { label: "B", command: "bold", title: "Bold" },
  { label: "I", command: "italic", title: "Italic" },
  { label: "U", command: "underline", title: "Underline" },
  { label: "S", command: "strikeThrough", title: "Strikethrough" },
];

const paragraphButtons = [
  { label: "Left", command: "justifyLeft" },
  { label: "Center", command: "justifyCenter" },
  { label: "Right", command: "justifyRight" },
  { label: "Justify", command: "justifyFull" },
];

const structureButtons = [
  { label: "Bullets", command: "insertUnorderedList" },
  { label: "Numbers", command: "insertOrderedList" },
  { label: "Outdent", command: "outdent" },
  { label: "Indent", command: "indent" },
];

function getTime() {
  return new Intl.DateTimeFormat("en", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
}

function countWords(text: string) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export function RichTextEditor({
  assignment,
  classroom,
}: {
  assignment: EditorAssignment;
  classroom: EditorClassroom;
}) {
  const editorRef = useRef<HTMLDivElement>(null);
  const lastTextLength = useRef(0);
  const autosaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [wordCount, setWordCount] = useState(assignment.wordCount);
  const [events, setEvents] = useState(startingEvents);
  const [saveStatus, setSaveStatus] = useState("Autosaved 18 seconds ago");
  const [snapshotCount, setSnapshotCount] = useState(4);

  const progress = useMemo(
    () => Math.min(100, Math.round((wordCount / assignment.wordLimit) * 100)),
    [assignment.wordLimit, wordCount],
  );

  useEffect(() => {
    if (!editorRef.current) {
      return;
    }

    editorRef.current.innerHTML = initialDocument;
    lastTextLength.current = editorRef.current.innerText.length;
    setWordCount(countWords(editorRef.current.innerText));

    return () => {
      if (autosaveTimer.current) {
        clearTimeout(autosaveTimer.current);
      }
    };
  }, []);

  function addEvent(type: string, detail: string) {
    setEvents((current) =>
      [{ id: crypto.randomUUID(), type, detail, time: getTime() }, ...current].slice(0, 7),
    );
  }

  function scheduleAutosave() {
    setSaveStatus("Saving...");

    if (autosaveTimer.current) {
      clearTimeout(autosaveTimer.current);
    }

    autosaveTimer.current = setTimeout(() => {
      setSaveStatus("Autosaved just now");
      setSnapshotCount((count) => count + 1);
    }, 650);
  }

  function refreshMetrics(type = "Edit") {
    const text = editorRef.current?.innerText ?? "";
    const nextLength = text.length;
    const delta = nextLength - lastTextLength.current;

    setWordCount(countWords(text));

    if (Math.abs(delta) > 2) {
      addEvent(type, delta >= 0 ? `${delta} characters added` : `${Math.abs(delta)} characters removed`);
    }

    lastTextLength.current = nextLength;
    scheduleAutosave();
  }

  function runCommand(command: string, value?: string) {
    editorRef.current?.focus();
    document.execCommand(command, false, value);
    addEvent("Format", command.replace(/([A-Z])/g, " $1").toLowerCase());
    refreshMetrics("Edit");
  }

  function createLink() {
    const url = window.prompt("Paste a link");

    if (!url) {
      return;
    }

    runCommand("createLink", url);
  }

  function insertCommentMarker() {
    editorRef.current?.focus();
    document.execCommand(
      "insertHTML",
      false,
      '<mark style="background:#fff1a8; padding: 0 3px;">commented text</mark>',
    );
    addEvent("Comment", "Inline comment marker added");
    refreshMetrics("Insert");
  }

  function insertTable() {
    editorRef.current?.focus();
    document.execCommand(
      "insertHTML",
      false,
      `<table style="width:100%; border-collapse: collapse; margin: 20px 0;">
        <tbody>
          <tr>
            <td style="border:1px solid #cfdcd4; padding:10px;">Evidence</td>
            <td style="border:1px solid #cfdcd4; padding:10px;">Explanation</td>
          </tr>
          <tr>
            <td style="border:1px solid #cfdcd4; padding:10px;">Source note</td>
            <td style="border:1px solid #cfdcd4; padding:10px;">Interpretation</td>
          </tr>
        </tbody>
      </table>`,
    );
    addEvent("Insert", "Table inserted");
    refreshMetrics("Insert");
  }

  function insertPageBreak() {
    editorRef.current?.focus();
    document.execCommand(
      "insertHTML",
      false,
      '<hr style="break-after: page; border: 0; border-top: 2px dashed #cfdcd4; margin: 32px 0;" />',
    );
    addEvent("Insert", "Page break inserted");
    refreshMetrics("Insert");
  }

  return (
    <main className="min-h-screen bg-[#e9eee9] text-[#17211e]">
      <header className="sticky top-0 z-20 border-b border-[#cfdcd4] bg-white">
        <div className="flex flex-col gap-4 px-4 py-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              href={`/student/classes/${assignment.classId}/assignments/${assignment.id}`}
              className="grid size-10 shrink-0 place-items-center rounded-md bg-[#17211e] text-sm font-black text-white"
            >
              SF
            </Link>
            <div className="min-w-0">
              <h1 className="truncate text-lg font-black">{assignment.title}</h1>
              <p className="truncate text-xs font-bold text-[#52605a]">
                {classroom.name} · {saveStatus}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="rounded-md border border-[#cfdcd4] bg-white px-4 py-2 text-sm font-black"
            >
              Export PDF
            </button>
            <button
              type="button"
              className="rounded-md bg-[#17211e] px-4 py-2 text-sm font-black text-white shadow-[3px_3px_0_#f2c75c]"
            >
              Submit assignment
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 border-t border-[#edf2ee] px-4 py-2">
          <select
            onChange={(event) => runCommand("formatBlock", event.target.value)}
            className="rounded-md border border-[#dbe6df] bg-[#fbfcf8] px-3 py-2 text-xs font-black outline-none"
            defaultValue="p"
          >
            <option value="p">Normal text</option>
            <option value="h1">Heading 1</option>
            <option value="h2">Heading 2</option>
            <option value="h3">Heading 3</option>
            <option value="blockquote">Quote</option>
            <option value="pre">Code block</option>
          </select>

          <select
            onChange={(event) => runCommand("fontName", event.target.value)}
            className="rounded-md border border-[#dbe6df] bg-[#fbfcf8] px-3 py-2 text-xs font-black outline-none"
            defaultValue="Arial"
          >
            <option>Arial</option>
            <option>Georgia</option>
            <option>Times New Roman</option>
            <option>Courier New</option>
          </select>

          <select
            onChange={(event) => runCommand("fontSize", event.target.value)}
            className="rounded-md border border-[#dbe6df] bg-[#fbfcf8] px-3 py-2 text-xs font-black outline-none"
            defaultValue="4"
          >
            <option value="2">Small</option>
            <option value="3">Normal</option>
            <option value="4">Large</option>
            <option value="5">Title</option>
          </select>

          <span className="mx-1 hidden h-9 w-px bg-[#dbe6df] sm:block" />

          {formatButtons.map((button) => (
            <button
              key={button.command}
              type="button"
              title={button.title}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => runCommand(button.command)}
              className="min-w-9 rounded-md border border-[#dbe6df] bg-[#fbfcf8] px-3 py-2 text-xs font-black hover:border-[#17211e]"
            >
              {button.label}
            </button>
          ))}

          <label className="flex items-center gap-2 rounded-md border border-[#dbe6df] bg-[#fbfcf8] px-3 py-2 text-xs font-black">
            Text
            <input
              type="color"
              defaultValue="#17211e"
              onChange={(event) => runCommand("foreColor", event.target.value)}
              className="size-5"
            />
          </label>

          <label className="flex items-center gap-2 rounded-md border border-[#dbe6df] bg-[#fbfcf8] px-3 py-2 text-xs font-black">
            Mark
            <input
              type="color"
              defaultValue="#fff1a8"
              onChange={(event) => runCommand("hiliteColor", event.target.value)}
              className="size-5"
            />
          </label>

          <span className="mx-1 hidden h-9 w-px bg-[#dbe6df] sm:block" />

          {paragraphButtons.map((button) => (
            <button
              key={button.command}
              type="button"
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => runCommand(button.command)}
              className="rounded-md border border-[#dbe6df] bg-[#fbfcf8] px-3 py-2 text-xs font-black hover:border-[#17211e]"
            >
              {button.label}
            </button>
          ))}

          {structureButtons.map((button) => (
            <button
              key={button.command}
              type="button"
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => runCommand(button.command)}
              className="rounded-md border border-[#dbe6df] bg-[#fbfcf8] px-3 py-2 text-xs font-black hover:border-[#17211e]"
            >
              {button.label}
            </button>
          ))}

          <button
            type="button"
            onMouseDown={(event) => event.preventDefault()}
            onClick={createLink}
            className="rounded-md border border-[#dbe6df] bg-[#fbfcf8] px-3 py-2 text-xs font-black hover:border-[#17211e]"
          >
            Link
          </button>
          <button
            type="button"
            onMouseDown={(event) => event.preventDefault()}
            onClick={insertCommentMarker}
            className="rounded-md border border-[#dbe6df] bg-[#fff8e6] px-3 py-2 text-xs font-black hover:border-[#17211e]"
          >
            Comment
          </button>
          <button
            type="button"
            onMouseDown={(event) => event.preventDefault()}
            onClick={insertTable}
            className="rounded-md border border-[#dbe6df] bg-[#fbfcf8] px-3 py-2 text-xs font-black hover:border-[#17211e]"
          >
            Table
          </button>
          <button
            type="button"
            onMouseDown={(event) => event.preventDefault()}
            onClick={insertPageBreak}
            className="rounded-md border border-[#dbe6df] bg-[#fbfcf8] px-3 py-2 text-xs font-black hover:border-[#17211e]"
          >
            Page break
          </button>
          <button
            type="button"
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => runCommand("removeFormat")}
            className="rounded-md border border-[#dbe6df] bg-[#fbfcf8] px-3 py-2 text-xs font-black hover:border-[#17211e]"
          >
            Clear
          </button>
          <button
            type="button"
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => runCommand("undo")}
            className="rounded-md border border-[#dbe6df] bg-[#fbfcf8] px-3 py-2 text-xs font-black hover:border-[#17211e]"
          >
            Undo
          </button>
          <button
            type="button"
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => runCommand("redo")}
            className="rounded-md border border-[#dbe6df] bg-[#fbfcf8] px-3 py-2 text-xs font-black hover:border-[#17211e]"
          >
            Redo
          </button>
        </div>
      </header>

      <section className="grid gap-5 px-4 py-6 xl:grid-cols-[240px_1fr_340px]">
        <aside className="space-y-4 xl:sticky xl:top-32 xl:h-fit">
          <div className="rounded-lg border border-[#cfdcd4] bg-white p-4">
            <p className="text-sm font-black text-[#5b8f84]">Faculty question</p>
            <p className="mt-2 text-sm leading-6 text-[#52605a]">{assignment.question}</p>
          </div>

          <div className="rounded-lg border border-[#cfdcd4] bg-white p-4">
            <h2 className="text-lg font-black">Document outline</h2>
            <div className="mt-3 space-y-2 text-sm font-bold text-[#52605a]">
              <button type="button" className="block text-left hover:text-[#17211e]">
                Introduction
              </button>
              <button type="button" className="block text-left hover:text-[#17211e]">
                Body paragraph draft
              </button>
              <button type="button" className="block text-left hover:text-[#17211e]">
                Evidence notes
              </button>
            </div>
          </div>
        </aside>

        <div className="mx-auto w-full max-w-4xl">
          <article className="min-h-[980px] rounded-sm border border-[#d4ddd6] bg-white px-8 py-10 shadow-[0_20px_70px_rgba(23,33,30,0.14)] sm:px-14 lg:px-20">
            <input
              defaultValue={assignment.title}
              onChange={scheduleAutosave}
              className="w-full border-none bg-transparent text-4xl font-black leading-tight outline-none"
            />
            <div
              ref={editorRef}
              contentEditable
              suppressContentEditableWarning
              onInput={() => refreshMetrics("Edit")}
              onPaste={() => {
                addEvent("Paste", "Pasted content captured");
                scheduleAutosave();
              }}
              className="prose-scriptflow mt-8 min-h-[780px] rounded-md border border-transparent text-lg leading-9 text-[#26342f] outline-none focus:border-[#edf2ee]"
            />
          </article>
        </div>

        <aside className="space-y-4 xl:sticky xl:top-32 xl:h-fit">
          <div className="rounded-lg border border-[#cfdcd4] bg-white p-5 shadow-[0_16px_45px_rgba(23,33,30,0.07)]">
            <h2 className="text-xl font-black">Writing progress</h2>
            <div className="mt-4 h-2 rounded-sm bg-[#edf2ee]">
              <div className="h-2 rounded-sm bg-[#5db7a7]" style={{ width: `${progress}%` }} />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-md bg-[#f7f9f5] p-3">
                <p className="text-xs font-black text-[#52605a]">Words</p>
                <p className="mt-1 text-xl font-black">
                  {wordCount}/{assignment.wordLimit}
                </p>
              </div>
              <div className="rounded-md bg-[#f7f9f5] p-3">
                <p className="text-xs font-black text-[#52605a]">Snapshots</p>
                <p className="mt-1 text-xl font-black">{snapshotCount}</p>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-[#cfdcd4] bg-white p-5">
            <h2 className="text-xl font-black">Live replay buffer</h2>
            <div className="mt-4 space-y-3">
              {events.map((event) => (
                <div
                  key={event.id}
                  className="rounded-md border border-[#dbe6df] p-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-black">{event.type}</span>
                    <span className="text-xs font-bold text-[#7b8982]">{event.time}</span>
                  </div>
                  <p className="mt-1 text-sm font-bold text-[#52605a]">{event.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-[#cfdcd4] bg-[#17211e] p-5 text-white">
            <h2 className="text-xl font-black">Autosave stack</h2>
            <div className="mt-4 space-y-2 text-sm font-bold text-[#dce9e5]">
              <p>Memory buffer: active</p>
              <p>Local storage: synced</p>
              <p>Backend batch: queued</p>
              <p>Snapshot: every 60 seconds</p>
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}
