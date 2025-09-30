'use client'
import { deleteUser } from "@/actions/user";
import { useActionState, useEffect } from "react";
import { toast } from "react-toastify";

export default function Delete({ id }: { id: string }) {

    const [state, formActoin, pending] = useActionState(deleteUser, { message: '', status: '' })

    useEffect(() => {
        if (state.status === 'success') {
            toast.success('کاربر مورد نظر حذف شد')
        } else if (state.status === 'error') {
            toast.error(state.message)
        }
    }, [state])

    return (
        <form action={formActoin}>
            <input type="hidden" value={id} name='id' />
            <button disabled={pending} type="submit" className="btn btn-dark mt-3">
                {pending && <div className="spinner-border spinner-border-sm"></div>}
                حذف کاربر
            </button>
        </form>
    );
}