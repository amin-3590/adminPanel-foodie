'use client'

import { deleteCoupon } from "@/actions/coupon";
import { useActionState, useEffect } from "react";
import { Bounce, toast } from "react-toastify";

export default function Delete({ id }: { id: number }) {

    const [state, formActoin, pending] = useActionState(deleteCoupon, { message: '', status: '' })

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
        <form action={formActoin}>
            <input type="hidden" name="id" value={id} />
            <button disabled={pending} type="submit" className="btn btn-dark mt-3">
                {pending && <div className="spinner-border spinner-border-sm"></div>}
                حذف
            </button>
        </form>
    );
}