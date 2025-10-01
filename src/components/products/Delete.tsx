'use client'

import { deleteProduct } from "@/actions/product";
import { useActionState, useEffect } from "react";
import { Bounce, toast } from "react-toastify";

export default function Delete({ id }: { id: string }) {

    const [state, formActoin, pending] = useActionState(deleteProduct, { message: '', status: '' })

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

    }, [state])

    return (
        <form action={formActoin} className="mb-4">
            <input type="hidden" value={id} name='id' />
            <button disabled={pending} type="submit" className="btn btn-dark mt-3">
                {pending && <div className="spinner-border spinner-border-sm"></div>}
                حذف محصول
            </button>
        </form>
    );
}