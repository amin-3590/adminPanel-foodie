'use server'

import { deleteFetch, editFetch, postFetch } from "@/utils/Fetch";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

interface MessageType {
    name?: string[];
    password?: string[];
    email?: string[];
    cellphone?: string[];
}

interface UserType {
    message: string;
    status: string;
    user?: {
        id?: number,
        name?: string,
        email?: string,
        cellphone?: string,
        password?: string;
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

async function createUser(state: UserType, formData: FormData) {
    const name = formData.get("name");
    const email = formData.get("email");
    const cellphone = formData.get("cellphone");
    const password = formData.get("password");

    if (name === '') {
        return {
            status: "error",
            message: " فیلد نام کاربر الزامی است",
        };
    }

    if (email === '') {
        return {
            status: "error",
            message: " فیلد ایمیل کاربر الزامی است",
        };
    }

    const pattern = /^(\+98|0)?9\d{9}$/i;

    if (cellphone === '' || !pattern.test(cellphone as string)) {
        return {
            status: "error",
            message: " فیلد شماره تماس کاربر نامعتبر است",
        };
    }

    if (password === '') {
        return {
            status: "error",
            message: " فیلد رمز عبور کاربر الزامی است",
        };
    }

    const data = await postFetch("/users", { name, email, cellphone, password })

    if (data.status === 'success') {
        revalidatePath('/users')

        return {
            status: "success",
            message: "کاربر مورد نظر ثبت شد",
        }

    } else {
        return {
            status: "error",
            message: handelError(data.message),
        }
    }
}


async function deleteUser(state: UserType, formData: FormData) {
    const id = formData.get("id");

    if (id === '' || id === null) {
        return {
            status: "error",
            message: " شناسه کاربر الزامی است",
        };
    }


    const data = await deleteFetch(`/users/${id}`);

    if (data.status === "success") {
        revalidatePath('/users')
        redirect('/users')

    } else {
        return {
            status: "error",
            message: handelError(data.message),
        };
    }
}


async function editUser(state: UserType, formData: FormData) {
    const id = formData.get("id");
    const name = formData.get("name");
    const email = formData.get("email");
    const cellphone = formData.get("cellphone");

    if (id === '' || id === null) {
        return {
            status: "error",
            message: " شناسه کاربر الزامی است",
        };
    }

    if (name === '') {
        return {
            status: "error",
            message: " فیلد نام کاربر الزامی است",
        };
    }

    if (email === '') {
        return {
            status: "error",
            message: " فیلد ایمیل کاربر الزامی است",
        };
    }

    const pattern = /^(\+98|0)?9\d{9}$/i;

    if (cellphone === '' || !pattern.test(cellphone as string)) {
        return {
            status: "error",
            message: " فیلد شماره تماس کاربر نامعتبر است",
        };
    }


    const data = await editFetch(`/users/${id}`, { name, email, cellphone })

    if (data.status === 'success') {
        revalidatePath('/users')

        return {
            status: "success",
            message: "کاربر مورد نظر ویرایش شد",
        }

    } else {
        return {
            status: "error",
            message: handelError(data.message),
        }
    }
}


export { createUser, deleteUser, editUser }