import Table from "@/components/users/Table";
import Link from "next/link";


export default async function UsersPage({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {

    const param = new URLSearchParams()
    const resolveParams = (await searchParams)

    if (resolveParams.page) {
        param.set('page', resolveParams.page?.toString())
    }


    return (
        <>
            <div
                className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
                <h4 className="fw-bold">کاربران</h4>
                <Link href='/users/create' type="button" className="btn btn-sm btn-outline-dark">ایجاد کاربر</Link>
            </div>


            <Table param={param.toString()} />
        </>
    );
}