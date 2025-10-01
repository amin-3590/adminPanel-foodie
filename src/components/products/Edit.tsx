/* eslint-disable @next/next/no-img-element */
'use client'

import { getBlurDataUrl } from "@/utils/Helper";
import Image from "next/image";
import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import { Bounce, toast } from "react-toastify";
import { useRouter } from "next/navigation";

import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian"
import persian_fa from "react-date-object/locales/persian_fa"
import TimePicker from "react-multi-date-picker/plugins/time_picker";
import DatePanel from "react-multi-date-picker/plugins/date_panel";
import DateObject from "react-date-object";
import gregorian from 'react-date-object/calendars/gregorian'
import gregorian_en from 'react-date-object/locales/gregorian_en'
import { editProduct } from "@/actions/product";



interface CategoriesType {
    id: number,
    name: string,
}

interface ProductType {
    name: string
    id: number
    primary_image: string
    category: string
    is_sale: boolean
    status: string
    price: number
    sale_price: number
    quantity: number
    date_on_sale_from: string
    date_on_sale_to: string
    date_on_sale_from_gregorian: string
    date_on_sale_to_gregorian: string
    description: string
}

export default function Edit({ product, categories }: { product: ProductType, categories: CategoriesType[] }) {


    const [state, formActoin, pending] = useActionState(editProduct, { message: '', status: '' })
    const router = useRouter()
    const formRef = useRef<HTMLFormElement>(null)

    const [previewImage, setPreviewImage] = useState<string | null>(null);
    const primaryImageRef = useRef<HTMLInputElement>(null);
    const [dateOnSale, setDateOnSale] = useState<{ persian: string, gregorian: string }[]>([])


    useEffect(() => {
        if (product.is_sale) {
            setDateOnSale([
                {
                    "persian": product.date_on_sale_from,
                    "gregorian": product.date_on_sale_from_gregorian
                },
                {
                    "persian": product.date_on_sale_to,
                    "gregorian": product.date_on_sale_to_gregorian
                }
            ])
        }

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
                {
                    persian: value[0].format("YYYY-MM-DD HH:mm:ss"),
                    gregorian: value[0].convert(gregorian, gregorian_en).format("YYYY-MM-DD HH:mm:ss")
                },
                {
                    persian: value[1].format("YYYY-MM-DD HH:mm:ss"),
                    gregorian: value[1].convert(gregorian, gregorian_en).format("YYYY-MM-DD HH:mm:ss")
                }
            ])
        }
    }

    return (
        <form onSubmit={(e) => handleSubmit(e)} ref={formRef} className="row gy-4">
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

                        <div className={previewImage === null ? 'd-block' : 'd-none'}>
                            <Image src={product.primary_image} className='img-fluid rounded-2 shadow mb-3' width={350} height={220} alt="image" placeholder="blur" blurDataURL={getBlurDataUrl()} />
                            <input onChange={handelChangeImage} name="primary_image" ref={primaryImageRef} type="file" className="form-control" />
                        </div>

                    </div>
                </div>
            </div>


            <div className="col-md-3">
                <label className="form-label">تصاویر</label>
                <input name="images[]" multiple type="file" className="form-control" />
            </div>

            <div className="col-md-3">
                <label className="form-label">نام</label>
                <input name="name" type="text" className="form-control" defaultValue={product.name} />
            </div>

            <div className="col-md-3">
                <label className="form-label">دسته بندی</label>
                <select name="category_id" defaultValue={product.category} className="form-select">
                    <option value="" disabled>انتخاب دسته بندی</option>
                    {categories.map(item => (
                        <option key={item.id} value={item.id}>{item.name}</option>
                    ))}
                </select>
            </div>

            <div className="col-md-3">
                <label className="form-label">وضعیت</label>
                <select name="status" defaultValue={product.status} className="form-select">
                    <option value="1" >فعال</option>
                    <option value="0" >غیر فعال</option>
                </select>
            </div>

            <div className="col-md-3">
                <label className="form-label">قیمت</label>
                <input name="price" type="text" className="form-control" defaultValue={product.price} />
            </div>

            <div className="col-md-3">
                <label className="form-label">تعداد</label>
                <input name="quantity" type="text" className="form-control" defaultValue={product.quantity} />
            </div>

            <div className="col-md-3">
                <label className="form-label">قیمت حراجی</label>
                <input name="sale_price" type="text" className="form-control" defaultValue={product.sale_price} />
            </div>

            <div className="col-md-3">
                <label className="form-label">تاریخ شروع و پایان حراجی</label>
                <DatePicker
                    inputClass="form-control"
                    onChange={changeDateOnSale}
                    value={dateOnSale.map(time => time.persian)}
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

                <input name="date_on_sale_from" type="hidden" value={dateOnSale.length > 0 ? dateOnSale[0].gregorian : ""} />
                <input name="date_on_sale_to" type="hidden" value={dateOnSale.length > 0 ? dateOnSale[1].gregorian : ""} />
            </div>


            <div className="col-12">
                <label className="form-label">توضیحات</label>
                <textarea className="form-control" name="description" defaultValue={product.description} rows={5}></textarea>
            </div>

            <input type="hidden" name="id" defaultValue={product.id} />
            <input type="hidden" name="_method" defaultValue='PUT' />

            <div>
                <button disabled={pending} type="submit" className="btn btn-dark mt-3">
                    {pending && <div className="spinner-border spinner-border-sm"></div>}
                    ویرایش محصول
                </button>
            </div>
        </form >
    );
}