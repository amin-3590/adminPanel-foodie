'use client'

import { createCategory } from "@/actions/category";
import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";
import { Bounce, toast } from "react-toastify";

export default function CreatePage() {

    const [state, formActoin, pending] = useActionState(createCategory, { message: '', status: '' })
    const router = useRouter()

    useEffect(() => {
        if (state.status === 'success') {
            toast.success(state.message, {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
                transition: Bounce,
            })

            router.push("/categories")

        } else if (state.status === 'error') {
            toast.error(state.message, {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
                transition: Bounce,
            })
        }

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [state])

    return (
        <>
            <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
                <h4 className="fw-bold">ایجاد دسته بندی</h4>
            </div>

            <form action={formActoin} className="row gy-4">
                <div className="col-md-3">
                    <label className="form-label">نام</label>
                    <input name="name" type="text" className="form-control" />
                </div>
                <div className="col-md-3">
                    <label className="form-label">توضیحات</label>
                    <input name="description" type="text" className="form-control" />
                </div>

                <div>
                    <button disabled={pending} type="submit" className="btn btn-outline-dark mt-3">
                        {pending && <div className="spinner-border spinner-border-sm"></div>}
                        ایجاد دسته بندی
                    </button>
                </div>
            </form>
        </>
    );
}