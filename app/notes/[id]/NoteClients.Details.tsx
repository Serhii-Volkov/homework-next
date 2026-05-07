'use client'
//3. В клиентском компоненте использовать useQuery
//4. Показать:
//• title
//• дату
//• кнопку Show content / Hide content
//• кнопку Refetch
//• локальный счётчик кликов через useState
//• ссылку назад на /notes

import {useQuery } from '@tanstack/react-query'
import { useParams } from 'next/navigation'
import { getNoteDetails } from '@/lib/notes'
import { useState } from 'react'
import Link from 'next/link'

export default function NoteClientsDetails() {
    const { id } = useParams<{id: string}>()
    const {data, isLoading, isFetching, refetch} = useQuery({
       queryKey: ['note', id],
       queryFn: () => {
        return getNoteDetails(id)
       },
       refetchOnMount: false
    })
    const [show, setShow] = useState(false)
    const [count, setCount] = useState(0)
    
    console.log(`NoteDetails` + data)
    return (
        <>
            {isLoading && <div>Loading...</div>}
            <h4>Note details</h4>
            <h5>{data?.title}</h5>
            {show && <p>{data?.content}</p>}
            <button onClick={() => setShow((prev) => !prev)}>{show ? 'Hide content' : 'Show content'}</button>
            <Link href='/notes'>Back to notes</Link>
            {!isLoading && isFetching && <div> Refeching...</div>}
            <button onClick={() => refetch()}>Refech</button>
            <h6>{count}</h6>
            <button onClick={() => setCount(prev => prev + 1)}>click</button>
        </>
    )
}