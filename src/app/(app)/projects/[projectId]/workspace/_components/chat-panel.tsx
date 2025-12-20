"use client";

import { useState } from "react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

interface Task {
  id: string;
  label: string;
  status: "pending" | "in_progress" | "completed";
}

interface ChatPanelProps {
  projectName: string;
  initialPrompt?: string;
  onGenerateChanges?: (changeRequest: string) => Promise<void>;
  isGenerating?: boolean;
}

export function ChatPanel({
  projectName,
  initialPrompt,
  onGenerateChanges,
  isGenerating,
}: ChatPanelProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "user",
      content: initialPrompt || "I'd like a landing page for a fintech app with pricing plans and FAQs.",
    },
    {
      id: "2",
      role: "assistant",
      content: `I've generated a landing page based on your description. Is there anything you'd like to adjust?`,
    },
  ]);

  const [tasks, setTasks] = useState<Task[]>([
    { id: "1", label: "Planning", status: "completed" },
    { id: "2", label: "Generating sections", status: "completed" },
    { id: "3", label: "Running build", status: "completed" },
    { id: "4", label: "Fixing errors", status: "completed" },
    { id: "5", label: "Styling", status: "completed" },
  ]);

  const [input, setInput] = useState("");

  const handleSend = async () => {
    if (!input.trim() || isGenerating) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    const changeRequest = input;
    setInput("");

    // Add processing message
    setMessages((prev) => [
      ...prev,
      {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "I'll make those changes for you. Give me a moment...",
      },
    ]);

    // Update tasks to show in progress
    setTasks([
      { id: "1", label: "Analyzing request", status: "completed" },
      { id: "2", label: "Generating changes", status: "in_progress" },
      { id: "3", label: "Updating preview", status: "pending" },
    ]);

    // Call the actual generation function
    if (onGenerateChanges) {
      await onGenerateChanges(changeRequest);
    }

    // Complete tasks
    setTasks([
      { id: "1", label: "Analyzing request", status: "completed" },
      { id: "2", label: "Generating changes", status: "completed" },
      { id: "3", label: "Updating preview", status: "completed" },
    ]);

    // Add completion message
    setMessages((prev) => [
      ...prev,
      {
        id: (Date.now() + 2).toString(),
        role: "assistant",
        content: "Done! I've updated the website with your changes. Take a look at the preview.",
      },
    ]);
  };

  return (
    <aside className="flex w-80 flex-col border-r border-[#e2e8f0] bg-white">
      {/* Header */}
      <div className="border-b border-[#e2e8f0] px-4 py-3">
        <h2 className="text-sm font-semibold text-[#1e293b]">Chat</h2>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-4">
          {messages.map((message) => (
            <div key={message.id} className="flex gap-3">
              {/* Avatar */}
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-medium ${
                  message.role === "user"
                    ? "bg-[#e2e8f0] text-[#64748b]"
                    : "bg-[#2563eb] text-white"
                }`}
              >
                {message.role === "user" ? "U" : "AI"}
              </div>
              {/* Content */}
              <div className="flex-1">
                <p className="text-sm text-[#1e293b]">{message.content}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Tasks Section */}
        <div className="mt-6">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-[#64748b]">
            Tasks
          </h3>
          <div className="mt-3 space-y-2">
            {tasks.map((task) => (
              <div key={task.id} className="flex items-center gap-2">
                {/* Status indicator */}
                {task.status === "completed" ? (
                  <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#dcfce7]">
                    <svg
                      className="h-3 w-3 text-[#16a34a]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                ) : task.status === "in_progress" ? (
                  <div className="h-5 w-5 animate-spin rounded-full border-2 border-[#2563eb] border-t-transparent" />
                ) : (
                  <div className="h-5 w-5 rounded-full border-2 border-[#e2e8f0]" />
                )}
                <span
                  className={`text-sm ${
                    task.status === "completed"
                      ? "text-[#64748b]"
                      : task.status === "in_progress"
                        ? "font-medium text-[#2563eb]"
                        : "text-[#94a3b8]"
                  }`}
                >
                  {task.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Input */}
      <div className="border-t border-[#e2e8f0] p-4">
        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Ask for changes, for example add a testimonials section"
            className="h-10 flex-1 rounded-lg border border-[#e2e8f0] px-3 text-sm outline-none placeholder:text-[#94a3b8] focus:border-[#2563eb] focus:ring-2 focus:ring-[#2563eb]/20"
          />
          <button
            onClick={handleSend}
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#2563eb] text-white transition-colors hover:bg-[#1d4ed8]"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
              />
            </svg>
          </button>
        </div>
      </div>
    </aside>
  );
}
