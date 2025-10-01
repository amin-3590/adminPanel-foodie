/* eslint-disable @next/next/no-img-element */
'use client'

import { useRouter } from "next/navigation"
import { startTransition, useActionState, useEffect, useRef, useState } from "react"
import { Bounce, toast } from "react-toastify"

import DatePicker from "react-multi-date-picker";
import DatePanel from "react-multi-date-picker/plugins/date_panel";
import TimePicker from "react-multi-date-picker/plugins/time_picker";
import persian from "react-date-object/calendars/persian"
import persian_fa from "react-date-object/locales/persian_fa"
import DateObject from "react-date-object";
import gregorian from 'react-date-object/calendars/gregorian'
import gregorian_en from 'react-date-object/locales/gregorian_en'
import { createProduct } from "@/actions/product";


interface CategoriesType {
    id: number,
    name: string,
}

export default function Create({ categories }: { categories: CategoriesType[] }) {

    const [state, formActoin, pending] = useActionState(createProduct, { message: '', status: '' })
    const router = useRouter()
    const formRef = useRef<HTMLFormElement>(null)

    const [previewImage, setPreviewImage] = useState<string | null>(null);
    const primaryImageRef = useRef<HTMLInputElement>(null);
    const [dateOnSale, setDateOnSale] = useState<string[]>([])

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

            router.push("/products")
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

    const handelChangeImage = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setPreviewImage(URL.createObjectURL(file));
        }
    }

    const changeDateOnSale = (value: Array<DateObject>) => {
        if (value.length === 2) {
            setDateOnSale([
                value[0].convert(gregorian, gregorian_en).format("YYYY-MM-DD HH:mm:ss"),
                value[1].convert(gregorian, gregorian_en).format("YYYY-MM-DD HH:mm:ss")
            ])

        }
    }

    return (
        <form onSubmit={handleSubmit} ref={formRef} className="row gy-4">

            <div className="col-md-12 mb-5">
                <div className="row justify-content-center">
                    <div className="col-md-4">
                        <label className="form-label">تصویر اصلی</label>

                        {previewImage && (
                            <div className={previewImage ? 'position-relative' : 'd-none'}>
                                <img src={previewImage} alt="image" className='img-fluid rounded-2 shadow' width={350} height={220} />
                                <div onClick={() => { if (primaryImageRef.current) primaryImageRef.current.value = ''; setPreviewImage(null) }} className="position-absolute top-0 start-0">
                                    <i className="bi bi-x text-danger fw-bold fs-2 cursor-pointer"></i>
                                </div>
                            </div>
                        )}

                        <input onChange={handelChangeImage} name="primary_image" ref={primaryImageRef} type="file" className={previewImage ? 'd-none' : 'd-block form-control'} accept="image/*" />

                    </div>
                </div>
            </div>

            <div className="col-md-3">
                <label className="form-label">تصاویر</label>
                <input name="images[]" multiple type="file" className="form-control" />
            </div>

            <div className="col-md-3">
                <label className="form-label">نام</label>
                <input name="name" type="text" className="form-control" />
            </div>

            <div className="col-md-3">
                <label className="form-label">دسته بندی</label>
                <select name="category_id" defaultValue='' className="form-select">
                    <option value="" disabled>انتخاب دسته بندی</option>
                    {categories.map(category => (
                        <option key={category.id} value={category.id}>{category.name}</option>
                    ))}
                </select>
            </div>

            <div className="col-md-3">
                <label className="form-label">وضعیت</label>
                <select name="status" defaultValue='1' className="form-select">
                    <option value="1" >فعال</option>
                    <option value="0" >غیر فعال</option>
                </select>
            </div>

            <div className="col-md-3">
                <label className="form-label">قیمت</label>
                <input name="price" type="text" className="form-control" />
            </div>

            <div className="col-md-3">
                <label className="form-label">تعداد</label>
                <input name="quantity" type="text" className="form-control" />
            </div>

            <div className="col-md-3">
                <label className="form-label">قیمت حراجی</label>
                <input name="sale_price" type="text" className="form-control" />
            </div>

            <div className="col-md-3">
                <label className="form-label">تاریخ شروع و پایان حراجی</label>
                <DatePicker
                    inputClass="form-control"
                    onChange={changeDateOnSale}
                    calendar={persian}
                    locale={persian_fa}
                    calendarPosition="top-right"
                    format="YYYY-MM-DD HH:mm:ss"
                    range
                    rangeHover
                    plugins={[
                        <TimePicker key='time' position="bottom" />,
                        <DatePanel key='date' position="right" />
                    ]}
                />

                <input name="date_on_sale_from" type="hidden" value={dateOnSale[0] ?? ""} />
                <input name="date_on_sale_to" type="hidden" value={dateOnSale[1] ?? ""} />
            </div>

            <div className="col-12">
                <label className="form-label">توضیحات</label>
                <textarea name="description" className="form-control" rows={5}></textarea>
            </div>

            <div>
                <button disabled={pending} type="submit" className="btn btn-dark mt-3">
                    {pending && <div className="spinner-border spinner-border-sm"></div>}
                    ایجاد محصول
                </button>
            </div>
        </form >
    );
}