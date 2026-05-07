'use client'

import { useRouter } from 'next/navigation'

export default function BackButton() {
  const router = useRouter()

  function handleBack() {
     const isConfirmed = window.confirm('Вы уверены что хотите вернутся назад')

     if(isConfirmed) {
        router.back()   
     }
  }

  return (
    <button onClick={handleBack}>
      Back
    </button>
  )
}