import Link from "next/link"

export default function Header() {
    return(
        <nav className="flex justify-cente">
            <ul className="flex gap-4 items-center mx-auto">
                <li><Link href='/'>Home</Link></li>
                <li><Link href='/services'>Services</Link></li>
                <li><Link href='/contacts'>Contacts</Link></li>
                <li><Link href='/blog'>Blog</Link></li>
            </ul>
        </nav>
    )
}
