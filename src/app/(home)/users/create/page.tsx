'use client'

import { createUser } from "@/actions/user"
import { useRouter } from "next/navigation"
import { startTransition, useActionState, useEffect, useRef } from "react"
import { Bounce, toast } from "react-toastify"

export default function CreateUserPage() {

    const [state, formActoin, pending] = useActionState(createUser, { message: '', status: '' })
    const router = useRouter()
    const formRef = useRef<HTMLFormElement>(null)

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
            router.push("/users")
            formRef.current?.reset();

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

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {

        e.preventDefault()
        const data = new FormData(e.currentTarget)
        startTransition(() => {
            formActoin(data)
        })
    }
    return (
        <>
            <div
                className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
                <h4 className="fw-bold">ایجاد کاربر</h4>
            </div>

            <form onSubmit={(e) => handleSubmit(e)} ref={formRef} className="row gy-4">
                <div className="col-md-3">
                    <label className="form-label">نام</label>
                    <input name="name" type="text" className="form-control" />
                </div>
                <div className="col-md-3">
                    <label className="form-label">ایمیل</label>
                    <input name="email" type="email" className="form-control" />
                </div>
                <div className="col-md-3">
                    <label className="form-label">شماره تماس</label>
                    <input name="cellphone" type="text" className="form-control" />
                </div>
                <div className="col-md-3">
                    <label className="form-label">رمز عبور</label>
                    <input name="password" type="text" className="form-control" />
                </div>
                <div>
                    <button disabled={pending} type="submit" className="btn btn-dark mt-3">
                        {pending && <div className="spinner-border spinner-border-sm"></div>}
                        ایجاد کاربر
                    </button>
                </div>
            </form>
        </>
    );
}