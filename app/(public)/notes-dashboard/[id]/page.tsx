//На странице детали заметки вывести:
//
//title
//content
//createdAt
//updatedAt
import { getNoteDetails } from "@/lib/notes"
import BackButton from "@/components/BackButton"

type Props = {
    params: Promise<{ id: string }>
}

export default async function NotesByIdDashboardPage({params}: Props) {
    const {id} = await params
    const note = await getNoteDetails(id)
    
    return(
        <div>
            <h6> {note.title}</h6>
            <p>{note.content}</p>
            <p>{note.createdAt}</p>
            <p>{note.updatedAt}</p>
            <BackButton/>
            
        </div>
    )
}