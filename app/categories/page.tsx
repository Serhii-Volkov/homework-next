//Сделайте страницу Categories Dashboard.
//
//Что нужно сделать
//1. Создайте серверную страницу app/categories/page.tsx
//2. На сервере получите список категорий
//3. Передайте массив категорий в клиентский компонент через props
//4. В клиентском компоненте выведите список категорий
//5. Добавьте одну интеракцию:
//• select для сортировки категорий
//• сортировка по name:
//• от A до Z
//• от Z до A
//
//Что должно быть на экране
//На странице должно быть:
//• заголовок Categories Dashboard
//• select для выбора сортировки
//• список категорий
//
//У каждой категории показать:
//• name
//• description

import CategoryClient from "./CategoryClient"
import { getAllCategories } from "@/lib/categories"

export default async function CategoriesPage() {

    const res = await getAllCategories()
    console.log(res)
    

    return(
        <>
            <CategoryClient categories={res}/>
        </>
    )
}