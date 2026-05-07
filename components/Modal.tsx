 'use client'
import { useRouter } from "next/navigation"

 type Props = {
    children: React.ReactNode
 }

 export default function Modal({children}: Props) {

    const router = useRouter()

    function handleBack() {
        router.back()
    }

    return (
        <div onClick={handleBack} className="z-50 fixed flex items-center justify-center bg-gray-400">

            <div className="w-125 p-8 bg-white">
                {children}
                <button onClick={handleBack}>Close</button>
            </div>

        </div>
    )
 }