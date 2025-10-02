'use server'

import { deleteFetch, editFetch, postFetch } from "@/utils/Fetch";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";


interface MessageType {
    name?: string[];
    description?: string[];
}

interface CategoryType {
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

async function createCategory(state: CategoryType, formData: FormData) {
    const name = formData.get("name");
    const description = formData.get("description");

    if (name === '') {
        return {
            status: "error",
            message: " فیلد نام دسته بندی الزامی است",
        };
    }

    if (description === '') {
        return {
            status: "error",
            message: " فیلد توضیحات دسته بندی الزامی است",
        };
    }


    const data = await postFetch("/categories", { name, description })

    if (data.status === 'success') {
        revalidatePath('/categories')

        return {
            status: "success",
            message: "دسته بندی مورد نظر ایجاد شد",
        }

    } else {
        return {
            status: "error",
            message: handelError(data.message),
        }
    }
}


async function deleteCategory(state: CategoryType, formData: FormData) {
    const id = formData.get('id');

    if (id === '' || id === null) {
        return {
            status: "error",
            message: "شناسه دسته بندی الزامی است"
        }
    }


    const data = await deleteFetch(`/categories/${id}`)

    if (data.status === 'success') {
        revalidatePath('/categories')
        redirect('/categories');

    } else {
        return {
            status: "error",
            message: handelError(data.message),
        }
    }
}



async function editCategory(state: CategoryType, formData: FormData) {
    const id = formData.get('id');
    const name = formData.get("name");
    const description = formData.get("description");

    if (id === '' || id === null) {
        return {
            status: "error",
            message: "شناسه دسته بندی الزامی است"
        }
    }

    if (name === '') {
        return {
            status: "error",
            message: " فیلد نام دسته بندی الزامی است",
        };
    }

    if (description === '') {
        return {
            status: "error",
            message: " فیلد توضیحات دسته بندی الزامی است",
        };
    }

    const data = await editFetch(`/categories/${id}`, { name, description })

    if (data.status === 'success') {
        revalidatePath('/categories')

        return {
            status: 'success',
            message: "دسته بندی مورد نظر ویرایش شد",
        }

    } else {
        return {
            status: "error",
            message: handelError(data.message),
        }
    }
}



export { createCategory, deleteCategory, editCategory }