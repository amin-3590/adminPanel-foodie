'use client'
import { editUser } from "@/actions/user";
import { useRouter } from "next/navigation";
import { startTransition, useActionState, useEffect, useRef } from "react";
import { Bounce, toast } from "react-toastify";

interface DataUserType {
    id: number,
    name: string,
    email: string,
    cellphone: string,
    created_at: string
}

export default function Edit({ data }: { data: DataUserType }) {

    const [state, formActoin, pending] = useActionState(editUser, { message: '', status: '' })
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
        <form onSubmit={(e) => handleSubmit(e)} className="row gy-4">
            <div className="col-md-3">
                <label className="form-label">نام</label>
                <input name="name" type="text" className="form-control" defaultValue={data.name} />
            </div>
            <div className="col-md-3">
                <label className="form-label">ایمیل</label>
                <input name="email" type="email" className="form-control" defaultValue={data.email} />
            </div>
            <div className="col-md-3">
                <label className="form-label">شماره تماس</label>
                <input name="cellphone" type="text" className="form-control" defaultValue={data.cellphone} />
            </div>
            <div className="col-md-3">
                <label className="form-label">رمز عبور</label>
                <input type="text" className="form-control" />
            </div>
            <input type="hidden" value={data.id} name="id" />
            <div>
                <button disabled={pending} type="submit" className="btn btn-dark mt-3">
                    {pending && <div className="spinner-border spinner-border-sm"></div>}
                    ویرایش محصول
                </button>
            </div>
        </form>
    );
}