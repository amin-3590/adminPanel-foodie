import Link from "next/link";
import Paginate from "../Paginate";
import { getFetch } from "@/utils/Fetch";

interface CategoriesType {
    id: number,
    name: string,
    description: string
}

export default async function Table({ param }: { param: string }) {

    const data = await getFetch(`/categories?${param}`)

    return (
        <>
            <div className="table-responsive">
                <table className="table align-middle">
                    <thead>
                        <tr>
                            <th>نام</th>
                            <th>توضیحات</th>
                            <th>عملیات</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.categories.map((category: CategoriesType) => (
                            <tr key={category.id}>
                                <td>{category.name}</td>
                                <td>{category.description}</td>
                                <td>
                                    <div className="d-flex">
                                        <Link href={`/categories/${category.id}`} className="btn btn-sm btn-outline-dark me-2"> نمایش </Link>
                                        <Link href={`/categories/edit/${category.id}`} className="btn btn-sm btn-dark"> ویرایش </Link>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Paginate links={data.meta.links} />
        </>
    );
}