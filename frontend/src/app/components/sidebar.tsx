import Link from "next/link";

export function Sidebar() {
    return (
        <aside>
            <nav>
                <ul>
                    <li>
                        <Link href="/projects">Proyectos</Link>
                    </li>
                </ul>
            </nav>
        </aside>
    )
}