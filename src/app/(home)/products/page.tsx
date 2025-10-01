import Loading from "@/components/Loading";
import Table from "@/components/products/Table";
import Link from "next/link";
import { Suspense } from "react";

export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {

    const param = new URLSearchParams()
    const resolveParams = (await searchParams)

    if (resolveParams.page) {
        param.set('page', resolveParams.page?.toString())
    }

    return (
        <>
            <div
                className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
                <h4 className="fw-bold">محصولات</h4>
                <Link href='/products/create' type="button" className="btn btn-sm btn-outline-dark">ایجاد محصول</Link>
            </div>

            <Suspense fallback={<Loading />}>
                <Table param={param.toString()} />
            </Suspense>
        </>
    );
}