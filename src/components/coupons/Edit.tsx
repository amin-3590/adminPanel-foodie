'use client'

import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import { Bounce, toast } from "react-toastify";

import DatePicker, { DateObject } from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian"
import persian_fa from "react-date-object/locales/persian_fa"
import gregorian from "react-date-object/calendars/gregorian"
import gregorian_en from "react-date-object/locales/gregorian_en"
import { editCoupon } from "@/actions/coupon";

interface CouponType {
    id: number
    code: string,
    percentage: string,
    expired_at: string,
    expired_at_gregorian: string
}

export default function Edit({ coupon }: { coupon: CouponType }) {

    const [state, formActoin, pending] = useActionState(editCoupon, { message: '', status: '' })
    const router = useRouter();
    const [dateExpire, setDateExpire] = useState<{ persian: string, gregorian: string }>({
        'persian': coupon.expired_at,
        'gregorian': coupon.expired_at_gregorian
    });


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

            router.push('/coupons')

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
        setDateExpire({
            'persian': value.format("YYYY-MM-DD HH:mm:ss"),
            'gregorian': value.convert(gregorian, gregorian_en).format("YYYY-MM-DD HH:mm:ss")
        })
    }

    return (
        <form action={formActoin} className="row gy-4">
            <div className="col-md-3">
                <label className="form-label">کد</label>
                <input name='code' defaultValue={coupon.code} type="text" className="form-control" />
            </div>

            <div className="col-md-3">
                <label className="form-label">درصد</label>
                <input name='percentage' defaultValue={coupon.percentage} type="text" className="form-control" />
            </div>

            <div className="col-md-3">
                <label className="form-label">تاریخ انقضا</label>
                <DatePicker
                    inputClass="form-control"
                    value={dateExpire.persian}
                    calendar={persian}
                    locale={persian_fa}
                    onChange={changeDateExpire}
                    format="YYYY-MM-DD HH:mm:ss"
                />

                <input name='expired_at' value={dateExpire.gregorian} type="hidden" />
            </div>

            <input type="hidden" name="id" defaultValue={coupon.id} />

            <div>
                <button disabled={pending} type="submit" className="btn btn-outline-dark mt-3">
                    {pending && <div className="spinner-border spinner-border-sm"></div>}
                    ویرایش تخفیف
                </button>
            </div>
        </form>
    );
}