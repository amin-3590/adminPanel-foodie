import Loading from "@/components/Loading";
import Table from "@/components/transactions/Table";
import { Suspense } from "react";

export default async function TransactionsPage({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {

    const param = new URLSearchParams()
    const resolveParams = (await searchParams)

    if (resolveParams.page) {
        param.set('page', resolveParams.page?.toString())
    }

    return (
        <>
            <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
                <h4 className="fw-bold">تراکنش ها</h4>
            </div>

            <Suspense fallback={<Loading />}>
                <Table param={param.toString()} />
            </Suspense>
        </>
    );
}