'use server'

import { postFetch } from "@/utils/Fetch";
import { cookies } from "next/headers";

interface MessageType {
    password?: string[];
    email?: string[]
}

interface LoginType {
    message: string;
    status: string;
    user?: {
        id?: number,
        name?: string,
        email?: string,
        cellphone?: string,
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

async function login(state: LoginType, formData: FormData) {
    const email = formData.get("email");
    const password = formData.get("password");

    if (!email || !password) {
        return {
            status: "error",
            message: "ایمیل و رمز عبور الزامی است",
        };
    }

    const data = await postFetch('/auth/login', { email, password })

    if (data.status === 'success') {
        (await cookies()).set({
            name: 'token',
            value: data.data.token,
            httpOnly: true,
            path: '/',
            maxAge: 60 * 60 * 24 * 7
        })

        return {
            status: "success",
            message: "ورود شما انجام شد",
            user: data.data.user,
        }
    } else {
        return {
            status: "error",
            message: handelError(data.message),
        }
    }
}

async function me() {
    const data = await postFetch("/auth/me", {});

    return data.data
}


async function logout() {

    const data = await postFetch('/auth/logout', {})

    if (data.status === 'success') {
        (await cookies()).delete('token')

        return {
            status: "success",
            message: "خروج شما انجام شد",
        }
        
    } else {
        return {
            status: "error",
            message: handelError(data.message),
        }
    }
}



export { login, me, logout }