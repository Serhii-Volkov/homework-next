//📌 1. Страница создания заметки
///notes/new
//
//👉 На странице должна быть форма:
//
//title
//content
//category (select из API)
//👉 При отправке:
//
//отправить POST /notes
//после успешного создания → редирект на страницу заметки

import CreateNotForm from "@/components/CreateNoteForm";
import { getAllCategories } from "@/lib/categories";



export default async function NewNotesPage() {
    const categories = await getAllCategories()

    return(
        <div>
            <h5>Create not</h5>
            <CreateNotForm categories={categories}/>
        </div>
        
    )
}