import Edit from "@/components/categories/Edit";
import { getFetch } from "@/utils/Fetch";

export default async function Page({ params }: { params: Promise<{ id: string }>; }) {

    const { id } = await params;
    const category = await getFetch(`/categories/${id}`);

    return (
        <>
            <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
                <h4 className="fw-bold">ویرایش دسته بندی: {category.name}</h4>
            </div>

            <Edit category={category} />
        </>
    );
}