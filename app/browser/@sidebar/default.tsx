import Link from "next/link";
import { getAllCategories } from "@/lib/categories";

const CategoriesSidebar = async() => {
    const categories = await getAllCategories()

    return (
        <ul>
            {categories.map((c) => (
                <li key={c.id}>
                    <Link href={`/browser/${c.id}`}>{c.name}</Link>
                </li>
            ))}
        </ul>
    )
} 

export default CategoriesSidebar