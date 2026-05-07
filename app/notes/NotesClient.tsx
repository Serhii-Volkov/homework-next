"use client";
import type { Note } from "@/lib/notes";
import { useState, useMemo } from "react";
import Link from "next/link";

type Props = {
  notes: Note[];
};

export default function NotesClient({ notes }: Props) {
  //throw new Error('Принудительная ошибка');
  const [value, setValue] = useState("");
  const [showLong, setShowLong] = useState(false);

  const visibalNotes = useMemo(() => {
    let filterNote = [...notes];
    if (value.trim()) {
      filterNote = filterNote.filter((n) => n.title.includes(value));
    }
    if (showLong) {
      filterNote = filterNote.filter((n) => n.content.length > 50);
    }
    return filterNote;
  }, [value, showLong]);

  return (
    <>
      <div>
        <h4>Total show: {visibalNotes.length}</h4>
        <h4>Total Notes: {notes.length}</h4>
      </div>

      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <input
        type="checkbox"
        checked={showLong}
        onChange={() => setShowLong((prev) => !prev)}
      />

      {visibalNotes.map((n) => (
        <li key={n.id}>
          <h3>Title: {n.title}</h3>
          <p>Content: {n.content}</p>
          <Link href={`/notes/${n.id}`}>
            Open
          </Link>
        </li>
      ))}
    </>
  );
}
