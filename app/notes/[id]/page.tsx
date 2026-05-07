
import { getNoteDetails } from "@/lib/notes"
import Link from "next/link"
import { QueryClient, HydrationBoundary, dehydrate } from "@tanstack/react-query"
import NoteClientsDetails from "./NoteClients.Details"

//Сделайте страницу деталей заметки /notes/[id].
//
//Что нужно:
//1. На сервере получить заметку
//2. Передать кэш в клиентский компонент
//3. В клиентском компоненте использовать useQuery
//4. Показать:
//• title
//• дату
//• кнопку Show content / Hide content
//• кнопку Refetch
//• локальный счётчик кликов через useState
//• ссылку назад на /notes

type Props = {
    params: Promise<{id: string}>
}

export default async function NoteDetailsPage({params}: Props) {
 const {id} = await params
 //const formatedDate = note.updatedAt ? note.updatedAt  : note.createdAt 

 const queryClient = new QueryClient()

 queryClient.prefetchQuery({
    queryKey: ['note', id],
    queryFn: () => {
       return getNoteDetails(id)
    }
 })

  return (
  <div>
   <HydrationBoundary state={dehydrate(queryClient)}>
        <NoteClientsDetails />
   </HydrationBoundary>

    <Link href='/notes'>Back to Dashboard</Link>
  </div>

  )}