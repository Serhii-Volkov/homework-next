// На странице /notes-dashboard вывести список заметок, полученных с API.
// Для каждой заметки показать:
// title
// content
// link to details page
// 
// Клик по заметке должен вести на:
// /notes-dashboard/[id]

import { getNotes } from "@/lib/notes"
import Link from "next/link"

export default async function NotesDashboardPage() {
    const notes = await getNotes()

    return(
        <ul>
            {notes.notes.map((n) => (
                <li key={n.id}>
                    <h6>Title: {n.title}</h6>
                    <p>Conyent: {n.content}</p>
                    <Link href={`/notes-dashboard/${n.id}`}>Open</Link>
                </li>
            ))}
        </ul>
    )
}