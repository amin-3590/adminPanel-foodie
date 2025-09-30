'use client'

import { usePathname, useRouter, useSearchParams } from "next/navigation";

interface LinksType {
    label: string,
    active: boolean
}

export default function Paginate({ links }: { links: LinksType[] }) {

    const pathName = usePathname()
    const searchParams = useSearchParams()
    const router = useRouter()

    const handlePage = (page: string) => {

        const params = new URLSearchParams(searchParams)
        params.set("page", page);

        router.replace(`${pathName}?${params.toString()}`)
    }


    return (
        <div className="d-flex justify-content-center mt-4">
            <nav aria-label="navigation">
                <ul className="pagination">
                    {links.slice(1, -1).map((link: LinksType, index: number) => (
                        <li onClick={() => handlePage(link.label)} key={index} className={link.active ? "page-item active" : "page-item"}>
                            <button className="page-link">{link.label}</button>
                        </li>
                    ))}
                </ul>
            </nav>
        </div>
    );
}