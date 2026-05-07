import {getNotes} from "@/lib/notes"
import NotesClient from "./NotesClient"

export default async function NotesPage() {
    

    const notes = await getNotes()
    console.log(notes)

    return (
        <>
            
             <NotesClient notes={notes.notes}/>
        
           
        </>
    )
}