"use client";

import { useEffect, useRef } from "react";
import "quill/dist/quill.snow.css";

interface QuillEditorProps {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
}

export default function QuillEditor({
  value,
  onChange,
  placeholder = "Write blog content...",
}: QuillEditorProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const quillRef = useRef<import("quill").default | null>(null);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  useEffect(() => {
    let mounted = true;

    async function initQuill() {
      if (!containerRef.current || quillRef.current) return;
      const Quill = (await import("quill")).default;
      if (!mounted || !containerRef.current) return;

      const editorEl = document.createElement("div");
      containerRef.current.innerHTML = "";
      containerRef.current.appendChild(editorEl);

      const quill = new Quill(editorEl, {
        theme: "snow",
        placeholder,
        modules: {
          toolbar: [
            [{ header: [1, 2, 3, false] }],
            ["bold", "italic", "underline", "strike"],
            [{ list: "ordered" }, { list: "bullet" }],
            ["blockquote", "code-block", "link"],
            ["clean"],
          ],
        },
      });

      if (value) {
        quill.root.innerHTML = value;
      }

      quill.on("text-change", () => {
        onChangeRef.current(quill.root.innerHTML);
      });

      quillRef.current = quill;
    }

    initQuill();

    return () => {
      mounted = false;
      quillRef.current = null;
    };
  }, [placeholder]);

  useEffect(() => {
    const quill = quillRef.current;
    if (quill && quill.root.innerHTML !== value) {
      quill.root.innerHTML = value || "";
    }
  }, [value]);

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface text-foreground [&_.ql-editor]:min-h-[220px] [&_.ql-toolbar]:border-border [&_.ql-container]:border-0">
      <div ref={containerRef} />
    </div>
  );
}
