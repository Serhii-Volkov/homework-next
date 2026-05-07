
type Props ={
    children: React.ReactNode,
    sidebar:  React.ReactNode   
}

const NotesLayout = ({children, sidebar}: Props) => {

    return (
        <div>
            <aside>{sidebar}</aside>
            <main>{children}</main>
        </div>
    )
}

export default NotesLayout