import type { Categories } from "@/lib/categories"
import Link from "next/link"

type Props = {
    categorys: Categories[]
}

export default function CategoryList({categorys}: Props) {

    return (
        <div>
            <h4>Category List</h4>

            <ul >
                <li className='border border-amber-500 gap-2 mt-4'>
                    <Link href={`/notes/view/all`}>
                        All
                    </Link>
                </li>
                {categorys?.map((c) => (
                    <li key={c.id} className='border border-amber-500 gap-2 mt-4'>
                        <Link href={`/notes/view/${c.id}`}>{c.name}</Link>
                    </li>
                ))}
            </ul>
        </div>
    )
}