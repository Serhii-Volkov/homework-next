//📌 Должны работать URL:
//
//Все заметки
///notes/browser/all
//👉 Показать ВСЕ заметки
//
//По категории
///notes/browser/:categoryId
//👉 Показать заметки этой категории
//
//Только последние (первые 3)
///notes/browser/:categoryId/recent
//👉 Показать первые 3 заметки категории
//
//Информация о фильтре
///notes/browser/:categoryId/info
//или
///notes/browser/all/info
//👉 Показать:
//
//выбранную категорию
//весь slug
//Ошибка
//Любой неправильный путь:
///notes/browser/test
///notes/browser/all/hello
///notes/browser/123/unknown
///notes/browser/123/recent/extra
//👉 Показать локальный not-found
//
//📌 На странице должно быть:
//
//Заголовок: Notes Browser
//Текущий путь (slug)
//Список категорий (кликабельный)
//Контент (зависит от URL)

import { getNotes } from "@/lib/notes"
import { getAllCategories } from "@/lib/categories"
import { notFound } from "next/navigation"
import NotesList from "@/components/NoteList"
import CategoryList from "@/components/CategoryList"

type Props = {
    params: Promise<{slug?: string[]}>
}

export default async function BrowserPage({params}: Props) {
    const {slug} = await params
    const categorys = await getAllCategories()
    
    if(!slug || slug.length === 0 || slug.length > 2) {
        notFound()
    }

    const first = slug[0]
    const second = slug[1]

    const ellaut = ['recent', 'info']

    if(second && !ellaut.includes(second)) {
        notFound()
    } 

   

    let categoryId: string | undefined 

    if(first.toLowerCase() === 'all') {
        categoryId = undefined
    } else {
       const exist = categorys.some((c) => c.id === first)
       if(!exist) {
            notFound()
       }
       categoryId = first
    }

    const res = await getNotes(categoryId)
    let notes = res.notes
    
    if(second === 'recent'){
        notes = notes.slice(0, 3)
    }

    return (
    <div>
      <h1>Docs Page</h1>
      {second === 'info' ? (
        <div>
            <h2>filter info</h2>
            <p>Category: {categoryId ?? 'all'  }</p>
        </div>
      ) : <h3>{categoryId ?? 'allNotes'}</h3>}
      <NotesList notes = {notes}/>
      

    
    </div>
    )
}

//<CategoryList categorys={categorys}/>