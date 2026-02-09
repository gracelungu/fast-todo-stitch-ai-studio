"use client";

import { useMemo, useState } from "react";

type Task = {
  id: string;
  text: string;
  priority: "High" | "Medium" | "Internal";
  completed: boolean;
};

type Filter = "All" | "Active" | "Completed";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: "1", text: "Design landing page hero section", priority: "High", completed: false },
    { id: "2", text: "Update system design tokens", priority: "Internal", completed: false },
    { id: "3", text: "Weekly sync with engineering", priority: "Medium", completed: true },
  ]);
  const [filter, setFilter] = useState<Filter>("All");
  const [text, setText] = useState("");

  const visible = useMemo(() => {
    if (filter === "Active") return tasks.filter((t) => !t.completed);
    if (filter === "Completed") return tasks.filter((t) => t.completed);
    return tasks;
  }, [tasks, filter]);

  const total = tasks.length;
  const done = tasks.filter((t) => t.completed).length;
  const active = total - done;

  const date = new Date();
  const dayName = date.toLocaleDateString("en-US", { weekday: "long" });
  const dayShort = date.toLocaleDateString("en-US", { month: "short", day: "numeric" });

  function addTask() {
    const v = text.trim();
    if (!v) return;
    setTasks((prev) => [
      { id: crypto.randomUUID(), text: v, priority: "Medium", completed: false },
      ...prev,
    ]);
    setText("");
  }

  return (
    <main className="min-h-screen bg-[linear-gradient(135deg,#0a1618_0%,#101f22_100%)] text-white">
      <div className="mx-auto max-w-[430px] min-h-screen border-x border-white/5 shadow-2xl flex flex-col">
        <header className="flex items-center justify-between p-6 pb-4">
          <div>
            <h1 className="text-3xl font-bold">ZenTask</h1>
            <p className="text-[#13c8ec] text-xs font-semibold uppercase tracking-widest mt-1">Focus Mode</p>
          </div>
          <div className="text-right">
            <p className="text-[#92c0c9] text-sm font-medium">{dayName}</p>
            <p className="text-white text-xl font-bold">{dayShort}</p>
          </div>
        </header>

        <div className="flex gap-3 px-6 py-4">
          <Stat label="Total" value={total} color="border-white/20 text-[#92c0c9]" />
          <Stat label="Active" value={active} color="border-[#13c8ec] text-[#13c8ec]" />
          <Stat label="Done" value={done} color="border-green-400 text-green-400" />
        </div>

        <div className="px-6 py-4">
          <div className="flex w-full items-center gap-2 bg-[#192f33] rounded-2xl border border-[#325e67] p-1.5 pl-4">
            <input
              className="flex-1 bg-transparent outline-none placeholder:text-[#92c0c9] py-3 text-base"
              placeholder="Add a new task..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addTask()}
            />
            <button
              onClick={addTask}
              disabled={!text.trim()}
              className={`h-11 px-4 rounded-xl font-semibold ${
                text.trim() ? "bg-[#13c8ec] text-[#101f22]" : "bg-[#234248] text-[#92c0c9] opacity-50"
              }`}
            >
              add
            </button>
          </div>
        </div>

        <div className="flex gap-2 px-6 py-2 overflow-x-auto">
          {(["All", "Active", "Completed"] as Filter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`h-9 shrink-0 rounded-full px-5 text-sm font-bold border transition ${
                filter === f
                  ? "bg-[#13c8ec] border-[#13c8ec] text-[#101f22]"
                  : "bg-[#234248] border-white/5 text-white"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="px-6 py-3 flex-1 pb-24">
          {visible.length === 0 ? (
            <div className="mt-8 p-8 border-2 border-dashed border-[#234248] rounded-3xl opacity-50 text-center">
              <p className="text-sm font-medium">All caught up for now!</p>
              <p className="text-xs text-[#92c0c9] mt-1">Enjoy your productive day.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {visible.map((task) => (
                <div key={task.id} className={`flex items-center gap-4 p-4 rounded-2xl border border-white/5 ${task.completed ? "bg-[#192f33]/30 opacity-60" : "bg-[#192f33]/50"}`}>
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() =>
                      setTasks((prev) => prev.map((t) => (t.id === task.id ? { ...t, completed: !t.completed } : t)))
                    }
                    className="h-5 w-5"
                  />
                  <div className="flex-1 min-w-0">
                    <p className={`text-base font-medium truncate ${task.completed ? "line-through" : ""}`}>{task.text}</p>
                    {!task.completed && <p className="text-[#92c0c9] text-xs">{task.priority} Priority</p>}
                  </div>
                  <button
                    onClick={() => setTasks((prev) => prev.filter((t) => t.id !== task.id))}
                    className="text-red-400 text-sm"
                  >
                    delete
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <nav className="mt-auto bg-[#101f22]/80 backdrop-blur-xl border-t border-white/5 px-8 pt-4 pb-8 flex justify-between text-[#92c0c9] text-xs font-bold sticky bottom-0">
          <span className="text-[#13c8ec]">Home</span>
          <span>Schedule</span>
          <span>Stats</span>
          <span>Settings</span>
        </nav>
      </div>
    </main>
  );
}

function Stat({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className={`flex-1 rounded-2xl p-4 bg-[rgba(35,66,72,0.4)] border-l-4 ${color}`}>
      <p className="text-xs font-medium uppercase">{label}</p>
      <p className="text-4xl font-bold mt-1 leading-none">{value}</p>
    </div>
  );
}
