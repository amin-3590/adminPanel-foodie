'use server'

import { deleteFetch, editFetch, postFetch } from "@/utils/Fetch";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";


interface MessageType {
    code?: string[],
    percentage?: string[],
    expired_at?: string[],
}

interface CouponType {
    message: string;
    status: string;
}

const handelError = (message: MessageType) => {
    const errors: string[] = []

    Object.keys(message).forEach((key) => {
        const messages = message[key as keyof MessageType]
        if (Array.isArray(messages)) {
            messages.forEach((msg) => {
                errors.push(msg)
            })
        }
    })

    return errors.join(',')
}


async function createCoupon(state: CouponType, formData: FormData) {
    const code = formData.get('code');
    const percentage = formData.get('percentage');
    const expired_at = formData.get('expired_at');

    if (code === '') {
        return {
            status: "error",
            message: "فیلد کد تخفیف الزامی است"
        }
    }

    if (percentage === '') {
        return {
            status: "error",
            message: "فیلد درصد الزامی است"
        }
    }

    if (expired_at === '') {
        return {
            status: "error",
            message: "فیلد تاریخ انقضا الزامی است"
        }
    }


    const data = await postFetch('/coupons', { code, percentage, expired_at })

    if (data.status === 'success') {
        revalidatePath('/coupons')

        return {
            status: "success",
            message: "کد تخفیف مورد نظر ایجاد شد",
        }

    } else {
        return {
            status: "error",
            message: handelError(data.message),
        }
    }
}

async function deleteCoupon(state: CouponType, formData: FormData) {
    const id = formData.get('id');

    if (id === '' || id === null) {
        return {
            status: "error",
            message: "شناسه تخفیف الزامی است"
        }
    }


    const data = await deleteFetch(`/coupons/${id}`)

    if (data.status === 'success') {
        revalidatePath('/coupons')
        redirect('/coupons')

    } else {
        return {
            status: "error",
            message: handelError(data.message),
        }
    }
}


async function editCoupon(state: CouponType, formData: FormData) {
    const id = formData.get('id');
    const code = formData.get('code');
    const percentage = formData.get('percentage');
    const expired_at = formData.get('expired_at');

    if (id === '' || id === null) {
        return {
            status: "error",
            message: "شناسه تخفیف الزامی است"
        }
    }

    if (code === '') {
        return {
            status: "error",
            message: "فیلد کد تخفیف الزامی است"
        }
    }

    if (percentage === '') {
        return {
            status: "error",
            message: "فیلد درصد الزامی است"
        }
    }

    if (expired_at === '') {
        return {
            status: "error",
            message: "فیلد تاریخ انقضا الزامی است"
        }
    }


    const data = await editFetch(`/coupons/${id}`, { code, percentage, expired_at })

    if (data.status === 'success') {
        revalidatePath('/coupons')

        return {
            status: "success",
            message: "کد تخفیف مورد نظر ویرایش شد",
        }

    } else {
        return {
            status: "error",
            message: handelError(data.message),
        }
    }
}






export { createCoupon, deleteCoupon, editCoupon }