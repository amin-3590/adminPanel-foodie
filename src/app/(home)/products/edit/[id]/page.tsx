import Edit from "@/components/products/Edit";
import { getFetch } from "@/utils/Fetch";

export default async function Page({ params }: { params: Promise<{ id: string }>; }) {

    const { id } = await params;
    const product = await getFetch(`/products/${id}`)
    const data = await getFetch('/categories')

    return (
        <>
            <div
                className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
                <h4 className="fw-bold">ویرایش محصول : {product.name}</h4>
            </div>

            <Edit product={product} categories={data.categories} />
        </>
    );
}