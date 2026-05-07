//3. В клиентском компоненте:
//• получить обе заметки через useQuery
//• показать:
//• title первой и второй заметки
//• длину текста (content.length)
//4. Добавить интерактив:
//• кнопка Switch notes
//👉 меняет местами заметки
//• кнопка Refetch both
//👉 делает refetch двух заметок
//• показать loading при refetch

'use client'
import { useQuery } from '@tanstack/react-query'
import { getNoteDetails } from '@/lib/notes'
import { useState } from 'react'

type Props = {
    id: string[]
}

export default function CompareClient({id}: Props) {
    const [order, setOrder] = useState(id)
    console.log(order)

    const noteA = useQuery({
        queryKey: ['note', order[0]], 
        queryFn: async() => {
            return await getNoteDetails(order[0])
        },
        staleTime: 60_000
    })
    
    const noteB = useQuery({
        queryKey: ['note', order[1]],
        queryFn: async() => {
          return await getNoteDetails(order[1])
        },
        staleTime: 60_000
    })

    //if(noteA.isLoading || noteB.isLoading ) {
    //    return <p>Loading...</p>
    //}

    const isFechingNow = noteA.isFetching || noteB.isFetching
    //const isLoading = noteA.isLoading || noteB.isLoading
    //const isFetching = noteA.isFetching || noteB.isFetching
    
    return(
        <>
            
            <h4>Compare</h4>
            {isFechingNow && <p>Loading...</p>}
            <div>
                <h6>{noteA.data?.title}</h6>
                <p>Длина текста: {noteA.data?.content.length}</p>
            </div>

            <div>
                <h6>{noteB.data?.title}</h6>
                <p>Длина текста: {noteB.data?.content.length}</p>
            </div>

            <button onClick={() => setOrder(([a, b]) => [b, a])}>Swich notes</button>
            <button onClick={() => {
                noteA.refetch()
                noteB.refetch()
                }}
            >
                Refetch both
            </button>
        </>
    )
}