
import Link from "next/link"

export default function notFound () {

    return (
        <>
            <h1>404 Error</h1>
            <Link href={'/browser/all'}>back</Link>
        </>
    )
}