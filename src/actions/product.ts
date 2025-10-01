'use server'

import { deleteFetch } from "@/utils/Fetch";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";


interface MessageType {
    name?: string[],
    category?: string[],
    primary_image?: string[],
    status?: string[],
    price?: string[],
    category_id?: string[],
    quantity?: string[],
    description?: string[],
    sale_price?: number,
    date_on_sale_from?: string[],
    date_on_sale_to?: string[],
}

interface ProductType {
    message: string;
    status: string;
    data?: {
        name?: string,
        primary_image?: string,
        price?: string,
        category_id?: string,
        quantity?: string,
    }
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


async function createProduct(state: ProductType, formData: FormData) {
    const primary_image = formData.get("primary_image") as File
    const name = formData.get("name");
    const category_id = formData.get("category_id");
    const price = formData.get("price");
    const quantity = formData.get("quantity")

    if (primary_image.size === 0) {
        return {
            status: "error",
            message: " تصویر اصلی کاربر الزامی است",
        };
    }

    if (name === '') {
        return {
            status: "error",
            message: "نام الزامی است",
        };
    }


    if (category_id === '') {
        return {
            status: "error",
            message: "دسته بندی الزامی است",
        };
    }

    if (price === '') {
        return {
            status: "error",
            message: "قیمت الزامی است",
        };
    }

    if (quantity === '') {
        return {
            status: "error",
            message: "تعداد الزامی است",
        };
    }

    const token = (await cookies()).get('token')

    const res = await fetch(`${process.env.API_URL}/products`, {
        cache: 'no-store',
        method: 'POST',
        headers: {
            'Accept': "application/json",
            'Authorization': `Bearer ${token?.value}`
        }, body: formData
    })

    const data = await res.json()

    if (data.status === 'success') {
        revalidatePath('/products')

        return {
            status: "success",
            message: "محصول مورد نظر ایجاد شد",
        }

    } else {
        return {
            status: "error",
            message: handelError(data.message),
        }
    }
}


async function deleteProduct(state: ProductType, formData: FormData) {
    const id = formData.get("id")


    if (id === '' || id === null) {
        return {
            status: "error",
            message: " شناسه محصول الزامی است",
        };
    }


    const data = await deleteFetch(`/products/${id}`)

    if (data.status === 'success') {
        revalidatePath('/products')
        redirect('/products')

    } else {
        return {
            status: "error",
            message: handelError(data.message),
        }
    }
}


async function editProduct(state: ProductType, formData: FormData) {
    const id = formData.get("id");
    const primary_image = formData.get("primary_image")
    const images = formData.get('images[]')
    const name = formData.get("name");
    const category_id = formData.get("category_id");
    const price = formData.get("price");
    const quantity = formData.get("quantity")

    if (id === '' || id === null) {
        return {
            status: "error",
            message: " شناسه محصول الزامی است",
        };
    }

    if (!(primary_image instanceof File) || primary_image.size === 0) {
        formData.delete("primary_image");
    }


    if (!(images instanceof File) || images.size === 0) {
        formData.delete("images[]");
    }

    if (name === '') {
        return {
            status: "error",
            message: "نام الزامی است",
        };
    }


    if (category_id === '') {
        return {
            status: "error",
            message: "دسته بندی الزامی است",
        };
    }

    if (price === '') {
        return {
            status: "error",
            message: "قیمت الزامی است",
        };
    }

    if (quantity === '') {
        return {
            status: "error",
            message: "تعداد الزامی است",
        };
    }

    const token = (await cookies()).get('token')

    const res = await fetch(`${process.env.API_URL}/products/${id}`, {
        cache: 'no-store',
        method: 'POST',
        headers: {
            'Accept': "application/json",
            'Authorization': `Bearer ${token?.value}`
        }, body: formData
    })

    const data = await res.json()

    if (data.status === 'success') {
        revalidatePath('/products')

        return {
            status: "success",
            message: "محصول مورد نظر ویرایش شد",
        }

    } else {
        return {
            status: "error",
            message: handelError(data.message),
        }
    }
}




export { createProduct, deleteProduct, editProduct }