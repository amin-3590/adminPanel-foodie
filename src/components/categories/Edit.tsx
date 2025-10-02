'use client'

import { editCategory } from "@/actions/category"
import { useRouter } from "next/navigation"
import { useActionState, useEffect } from "react"
import { Bounce, toast } from "react-toastify"

interface CategoryType {
    id: number,
    name: string,
    description: string
}

export default function Edit({ category }: { category: CategoryType }) {

    const [state, formActoin, pending] = useActionState(editCategory, { message: '', status: '' })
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
        <form action={formActoin} className="row gy-4">

            <div className="col-md-3">
                <label className="form-label">نام</label>
                <input name='name' defaultValue={category.name} type="text" className="form-control" />
            </div>

            <div className="col-md-3">
                <label className="form-label">توضیحات</label>
                <input name='description' defaultValue={category.description} type="text" className="form-control" />
            </div>

            <input type="hidden" name="id" defaultValue={category.id} />

            <div>
                <button disabled={pending} type="submit" className="btn btn-outline-dark mt-3">
                    {pending && <div className="spinner-border spinner-border-sm"></div>}
                    ویرایش دسته بندی
                </button>
            </div>
        </form>
    );
}