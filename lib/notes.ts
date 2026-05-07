import axios from "axios";

export type Note = {
    id: string,
    title: string,
    content: string,
    categoryId: string,
    userId: string,
    createdAt: string,
    updatedAt: string
    }

type NoteResponse = {
    notes: Note[];
    total: number
}

type CreateNote = {
    title: string,
    content: string,
    categoryId: string
}

function delay(ms: number) {
    new Promise((res) => {
        return setTimeout(res, ms)
    } )
}

export  async function getNotes(categoryId?: string) {
    const res = await axios.get<NoteResponse>('https://next-v1-notes-api.goit.study/notes', {
        params: {categoryId}
    })
    return res.data
}



export async function getNoteDetails(id: string) {
    const res = await axios.get<Note>(`https://next-v1-notes-api.goit.study/notes/${id}`)
    return res.data
}

export async function createNote({title, content, categoryId}: CreateNote) {
    const res = await axios.post('https://next-v1-notes-api.goit.study/notes', {
        title,
        content,
        categoryId
    })
   
    return res.data
}