type Props = {
    children: React.ReactNode,
    stats: React.ReactNode,

}

export default function NotesDashboardLayout({children, stats}: Props) {

    return(
        <section className='flex gap-4'>
            <aside className="w-1/3">{ stats}</aside>
            <main>{ children}</main>
        </section>
    )
}