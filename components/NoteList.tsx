import  { Note } from "@/lib/notes"
import Link from "next/link"

type Props = {
    notes: Note[]
}

export default function NotesList({notes}: Props) {

    return (
        <ul className="">
            {notes.map((n) =>(
                <li key={n.id} className='border border-amber-500 gap-10 mt-4 flex'>
                    <h6>Title: <br /> {n.title}</h6>
                    <p>Note Id: <br /> {n.id}</p>
                    <p>Content: <br /> {n.content}</p>
                    <p>Category Id: <br /> {n.categoryId}</p>
                    <Link href={`/notes/${n.id}`} className="mt-2.5">Open</Link>
                </li>
            )
            )}

        </ul>
    )
}