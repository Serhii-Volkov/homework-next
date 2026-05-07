import { getNoteDetails } from "@/lib/notes"
import Modal from "@/components/Modal"
type Props = {
    params: Promise<{id: string}>
}

export default async  function NotePreview({params}: Props) {

    const {id} = await params
    const note = await getNoteDetails(id)

    return(
        <div>
            <Modal>
                <h2>{note.title}</h2>
                <p>{note.content}</p>
            </Modal>
            
        </div>
    )
}