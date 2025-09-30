import Delete from "@/components/users/Delete";
import { getFetch } from "@/utils/Fetch";

export default async function UserPage({ params }: { params: Promise<{ id: string }>; }) {

    const { id } = (await params)
    const data = await getFetch(`/users/${id}`)

    return (
        <>
            <div
                className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
                <h4 className="fw-bold">کاربر : {data.name}</h4>
            </div>

            <div className="row gy-4">
                <div className="col-md-3">
                    <label className="form-label">نام</label>
                    <input disabled name="name" type="text" className="form-control" placeholder={data.name} />
                </div>
                <div className="col-md-3">
                    <label className="form-label">ایمیل</label>
                    <input disabled name="email" type="email" className="form-control" placeholder={data.email} />
                </div>
                <div className="col-md-3">
                    <label className="form-label">شماره تماس</label>
                    <input disabled name="cellphone" type="text" className="form-control" placeholder={data.cellphone} />
                </div>
                <Delete id={data.id} />
            </div>
        </>
    );
}