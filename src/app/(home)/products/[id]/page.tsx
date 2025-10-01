import Delete from "@/components/products/Delete";
import { getFetch } from "@/utils/Fetch";
import { numberFormat } from "@/utils/Helper";
import Image from "next/image";

interface ImageType {
    id: number;
    image: string;
}


export default async function Page({ params }: { params: Promise<{ id: string }>; }) {

    const { id } = await params;
    const product = await getFetch(`/products/${id}`)

    return (
        <div className="row gy-4">
            <div className="col-md-12 mb-5">
                <div className="row justify-content-center">
                    <div className="col-md-4">
                        <Image src={product.primary_image} alt="primary_image" className='img-fluid rounded-2 shadow' width={370} height={250} />
                    </div>
                </div>
            </div>

            <div className="col-md-3">
                <label className="form-label">نام</label>
                <input disabled type="text" className="form-control" placeholder={product.name} />
            </div>

            <div className="col-md-3">
                <label className="form-label">دسته بندی</label>
                <input disabled type="text" className="form-control" placeholder={product.category} />
            </div>

            <div className="col-md-3">
                <label className="form-label">وضعیت</label>
                <input disabled type="text" className="form-control" placeholder={product.status} />
            </div>

            <div className="col-md-3">
                <label className="form-label">قیمت</label>
                <input disabled type="text" className="form-control" placeholder={numberFormat(product.price)} />
            </div>

            <div className="col-md-3">
                <label className="form-label">تعداد</label>
                <input disabled type="text" className="form-control" placeholder={product.quantity} />
            </div>

            <div className="col-md-3">
                <label className="form-label">قیمت حراجی</label>
                <input disabled type="text" className="form-control" placeholder={numberFormat(product.sale_price)} />
            </div>

            <div className="col-md-3">
                <label className="form-label">تاریخ شروع حراجی</label>
                <input disabled type="text" className="form-control" placeholder={product.date_on_sale_from} />
            </div>

            <div className="col-md-3">
                <label className="form-label">تاریخ پایان حراجی</label>
                <input disabled type="text" className="form-control" placeholder={product.date_on_sale_to} />
            </div>

            <div className="col-12">
                <label className="form-label">توضیحات</label>
                <textarea disabled className="form-control" defaultValue={product.description} rows={5}></textarea>
            </div>

            <div className="col-md-3 d-flex gap-4">
                {product.images.length > 0 ? (
                    product.images.map((image: ImageType) => (
                        <Image key={image.id} alt="image" className='img-fluid rounded-2 shadow' src={image.image} width={300} height={200} />
                    ))
                ) : null}
            </div>

            <Delete id={product.id} />
        </div >
    );
}