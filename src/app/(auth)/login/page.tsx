'use client'

import { login } from "@/actions/auth"
import AuthContext from "@/context/AuthContext"
import { useRouter } from "next/navigation"
import { useActionState, useContext, useEffect } from "react"
import { Bounce, toast } from "react-toastify"

export default function Login() {

    const [stateLogin, formActionLogin, pending] = useActionState(login, { message: '', status: '' })
    const router = useRouter()
    const { loginContext } = useContext(AuthContext)

    useEffect(() => {
        if (stateLogin.status === 'success') {
            toast.success(stateLogin.message, {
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

            loginContext(stateLogin.user)
            router.push('/')

        } else if (stateLogin.status === 'error') {
            toast.error(stateLogin.message, {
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
    }, [stateLogin])

    return (
        <div className="row mt-5 justify-content-center align-items-center">
            <div className="col-md-3">
                <div className="card">
                    <form action={formActionLogin} className="card-body py-5">
                        <h4 className="mb-5 text-center">ورود به پنل ادمین</h4>
                        <div>
                            <div className="mb-3">
                                <label htmlFor="email" className="form-label">ایمیل</label>
                                <input name="email" type="email"
                                    className="form-control" id="email" />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="password" className="form-label">رمز عبور</label>
                                <input name="password" type="password"
                                    className="form-control" />
                            </div>
                            <button disabled={pending} type="submit" className="btn btn-dark">
                                {pending && <div className="spinner-border spinner-border-sm"></div>}
                                ورود
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}