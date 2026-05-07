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
//📌 2. Страница одной заметки (dynamic route)
///notes/[id]
//
//👉 Показать:
//
//title
//content
//categoryId
//createdAt
//👉 Если заметки нет → notFound()
//
//📌 3. Catch-all просмотр заметок
///notes/view/[...slug]
//
//Все заметки
///notes/view/all
//
//По категории
///notes/view/:categoryId
//
//Детальный режим
///notes/view/:categoryId/details/:id
//
//👉 показать конкретную заметку
//
//📌 4. Ошибки
//Любой неправильный URL:
//
///notes/view/test
///notes/view/123/unknown
///notes/view/123/details
///notes/view/123/details/999999 (если нет заметки)
//
//📌 5. На странице должно быть
//
//список категорий
//список заметок (если не details)
//детальный просмотр (если details)

import { notFound } from "next/navigation"
import { getNotes } from "@/lib/notes"
import { getAllCategories } from "@/lib/categories"
import NotesList from "@/components/NoteList"
import CategoryList from "@/components/CategoryList"
import { getNoteDetails } from "@/lib/notes"

type Props = {
    params: Promise<{slug: string[]}>
}

export default async function ViewPage({params}: Props) {
    const {slug} = await params
    const categories = await getAllCategories()

    if(!slug || slug.length === 0 || slug.length > 3) {
        notFound()
    }

    const [first, second, three] = slug
    const isAll = first === 'all'
    const isDetails = second === 'details'

    if(isAll && slug.length > 1){
        notFound()
    }

    const categoryExist = isAll ? true : categories.some(c => c.id === slug[0]) 

    if(!categoryExist) {
        notFound()
    }

    let title
    let content

    if(isDetails) {
        if(!three || slug.length !== 3) {
            notFound()
        }

        const note = await getNoteDetails(three)

        title = note.title
        content = (<div>
            <p>{note.content}</p>
            <p>{note.categoryId}</p>
            <p>{note.createdAt}</p>
        </div>)
    } else {
        const notes = await getNotes(isAll ? undefined : first)

        title = isAll ? 'All notes' : `Category ${first}`
        content = <NotesList notes={notes.notes}/>
    }
        

    return (
        <div>
            <h6>{title}</h6>
            <CategoryList categorys={categories}/>
            <div>{content}</div>
        </div>
    )
    


    

    //if(!slug || slug.length === 0) {
    //    notFound()
    //}
//
    //if(slug[0] === 'all' && slug.length === 1) {
    //    const notes = await getNotes()
    //    return (
    //        <div className="mx-w">
    //            <h6 className="text-center">All notes</h6>
//
    //            <div className="flex gap-4">
    //                <CategoryList categorys={categories}/> 
    //                <NotesList notes={notes.notes}/>
    //            </div>
    //        </div>
    //    )
    //}
//
    //const categoryExist = categories.some(c => c.id === slug[0]) 
//
    //if(!categoryExist ) {
    //    notFound()
    //}
//
    //if(slug.length === 1 ) {
    //    const notes = await getNotes(slug[0])
    //    return (
    //        <div className="mx-w">
    //           <h6 className="text-center mt-4">All notes of {slug[0]}</h6> 
    //           <div className="flex gap-4">
    //                <CategoryList categorys={categories}/> 
    //                <NotesList notes={notes.notes}/>
    //            </div>
    //        </div>
    //    )
    //}
//
//
//
    //if(slug[1] === 'details' && slug.length === 3) {
    //    const notes = await getNotes()
    //    const noteExist = notes.notes.some(n => n.id === slug[2])
    //    if(!noteExist) {
    //        notFound()
    //    }
    //    const note = await getNoteDetails(slug[2])
//
    //    
    //    return (
    //        <div>
    //            <h6>Title {note.title}</h6>
    //            <p>Content {note.content}</p>
    //        </div>
    //    )
    //}

}