import Edit from "@/components/users/Edit";
import { getFetch } from "@/utils/Fetch";

export default async function EditPage({ params }: { params: Promise<{ id: string }> }) {

    const { id } = await params;
    const data = await getFetch(`/users/${id}`)

    return (
        <>
            <div
                className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
                <h4 className="fw-bold">ویرایش کاربر : {data.name}</h4>
            </div>

            <Edit data={data} />
        </>

    );
}