'use client'



import { getAllCategories } from "@/lib/categories"
import { createNote } from "@/lib/notes";
import { useRouter } from "next/navigation";
import { Categories } from "@/lib/categories";



type Props = {
    categories: Categories[]
}


export default function CreateNotForm({categories}: Props) {

    const router = useRouter()

     const handleAction = async(formData: FormData) => {
        const title = formData.get('title') as string
        const content = formData.get('content') as string
        const categoryId = formData.get('category') as string

        const note = await createNote({title, content, categoryId})
        router.push(`/notes/${note.id}`)
    }
   
     

    return (
       <form action={handleAction}>
        <h5>Create new Notes</h5>

            <label>
                Add title:
                <input type="text" name='title'/>
            </label>

            <label>
                Add content:
                <textarea name='content'/>
            </label>
            <select name='category'>
                {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                ))}
            </select>

            <button type="submit">add</button>
       </form> 
    )
}