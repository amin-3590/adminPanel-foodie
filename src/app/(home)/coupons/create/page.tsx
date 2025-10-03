'use client'

import { useActionState, useEffect, useState } from "react";
import { Bounce, toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { createCoupon } from "@/actions/coupon";

import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian"
import persian_fa from "react-date-object/locales/persian_fa"
import gregorian from "react-date-object/calendars/gregorian"
import gregorian_en from "react-date-object/locales/gregorian_en"
import DateObject from "react-date-object";


export default function Create() {

    const [state, formActoin, pending] = useActionState(createCoupon, { message: '', status: '' })
    const router = useRouter()
    const [dateExpire, setDateExpire] = useState('');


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

            router.push("/coupons")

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


    function changeDateExpire(value: DateObject) {
        setDateExpire(value.convert(gregorian, gregorian_en).format("YYYY-MM-DD HH:mm:ss"))
    }

    return (
        <>
            <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
                <h4 className="fw-bold">ایجاد تخفیف</h4>
            </div>

            <form action={formActoin} className="row gy-4">
                <div className="col-md-3">
                    <label className="form-label">کد</label>
                    <input name='code' type="text" className="form-control" />
                </div>

                <div className="col-md-3">
                    <label className="form-label">درصد</label>
                    <input name='percentage' type="text" className="form-control" />
                </div>

                <div className="col-md-3">
                    <label className="form-label">تاریخ انقضا</label>
                    <DatePicker
                        inputClass="form-control"
                        calendar={persian}
                        locale={persian_fa}
                        onChange={changeDateExpire}
                        format="YYYY-MM-DD HH:mm:ss"
                    />

                    <input name='expired_at' value={dateExpire} type="hidden" />
                </div>

                <div>
                    <button disabled={pending} type="submit" className="btn btn-outline-dark mt-3">
                        {pending && <div className="spinner-border spinner-border-sm"></div>}
                        ایجاد تخفیف
                    </button>
                </div>
            </form>
        </>
    );
}