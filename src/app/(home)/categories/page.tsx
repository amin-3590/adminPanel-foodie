import Table from "@/components/categories/Table";
import Loading from "@/components/Loading";
import Link from "next/link";
import { Suspense } from "react";

export default async function CategoriesPage({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {

    const param = new URLSearchParams()
    const resolveParams = (await searchParams)

    if (resolveParams.page) {
        param.set('page', resolveParams.page?.toString())
    }

    return (
        <>
            <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
                <h4 className="fw-bold">دسته بندی ها</h4>
                <Link href="/categories/create" className="btn btn-sm btn-outline-dark">ایجاد دسته بندی</Link>
            </div>

            <Suspense fallback={<Loading />}>
                <Table param={param.toString()} />
            </Suspense>
        </>
    );
}