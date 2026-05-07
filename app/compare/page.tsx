//Что нужно сделать:
//1. На сервере:
//• получить список заметок (getNotes)
//• взять первые 2 заметки
//• сделать prefetchQuery для каждой (2 запроса)
//2. Передать данные через HydrationBoundary

import { getNotes, getNoteDetails } from "@/lib/notes";
import { QueryClient, dehydrate, HydrationBoundary } from '@tanstack/react-query'
import CompareClient from "./CompareClient";

export default async function ComparePage() {
    const queryClient = new QueryClient()

    const data = await getNotes()
    const firstTwo = data.notes.slice(0,2)

    await Promise.all(
        firstTwo.map(note =>
            queryClient.prefetchQuery({
                queryKey: ['note', note.id],
                queryFn: () => getNoteDetails(note.id)
            })
        )
    )

    return (
        <HydrationBoundary state={dehydrate(queryClient)}>
            <CompareClient id={firstTwo.map(n => n.id)}/>
        </HydrationBoundary>
    )
}