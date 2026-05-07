import { getNotes } from "@/lib/notes"

export default async function  StatsPage() {
    const notes = await getNotes()
    const totalNotes = notes.notes.length
    const notesWithContent = notes.notes.filter(n => n.content).length

    //const latestNoteDate = notes.notes.reduce((acc, item) => {
    //    const latestDate = new Date(acc.createdAt).getTime()
    //    const currentDate = new Date(item.createdAt).getTime()
    //    return currentDate > latestDate ? item : acc
    //}, notes.notes[0])

    const latestNoteDate = [...notes.notes].sort((a, b) => {
      return  new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    })[0]

    

    return (
        <div>
            <h4>Stats</h4>
            <ul>
                <li>Total notes: {totalNotes}</li>
                <li>Total notes with content: {notesWithContent}</li>
                <li>Latest date: {latestNoteDate.createdAt}</li>
            </ul>
        </div>
        
    )
}