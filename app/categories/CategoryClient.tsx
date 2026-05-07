'use client'
import type { Categories } from "@/lib/categories"
import { useState, useMemo } from "react"


type Props = {
    categories: Categories[]
}

type SortOption = 'asc' |  'desc'




export default function CategoryClient({categories}: Props) {
    const [sortOrder, setSortOrder] = useState<SortOption>('asc')


    const sortedCategories = useMemo(() => {
        const items = [...categories] 
        
        return items.sort((a, b) => {
            return sortOrder === 'asc' 
                ? a.name.localeCompare(b.name) 
                : b.name.localeCompare(a.name)
        })
    }, [categories, sortOrder])
    

    
 
    
    return (
        <>
        <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value as SortOption)}>
            <option value="asc">от A до Z</option>
            <option value="desc">от Z до A</option>
        </select>
        <ul>
           {
               sortedCategories.map((c) => (
                   <li key={c.id}>
                       <h4>{c.name}</h4>
                       <p>{c.description}</p>
                   </li>
               ))
           }
        </ul>
            
        </>
    )
}