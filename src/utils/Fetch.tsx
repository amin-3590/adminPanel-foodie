import { cookies } from "next/headers"

async function getFetch(url: string) {
    const token = (await cookies()).get('token')
    const res = await fetch(`${process.env.API_URL}${url}`, {
        cache: 'no-store',
        headers: {
            "Content-Type": "application/json",
            'Accept': 'application/json',
            'Authorization': `Bearer ${token?.value}`
        }
    })

    if (res.ok) {
        const data = await res.json()
        return data.data
    }
}


async function postFetch(url: string, body: object) {
    const token = (await cookies()).get('token')
    const res = await fetch(`${process.env.API_URL}${url}`, {
        method: 'POST',
        cache: 'no-store',
        headers: {
            "Content-Type": "application/json",
            'Accept': 'application/json',
            'Authorization': `Bearer ${token?.value}`
        }, body: JSON.stringify(body)
    })

    const data = await res.json()
    return data
}


async function deleteFetch(url: string) {
    const token = (await cookies()).get('token')
    const res = await fetch(`${process.env.API_URL}${url}`, {
        method: 'DELETE',
        cache: 'no-store',
        headers: {
            "Content-Type": "application/json",
            'Accept': 'application/json',
            'Authorization': `Bearer ${token?.value}`
        }
    })

    const data = await res.json()
    return data
}


async function editFetch(url: string, body: object) {
    const token = (await cookies()).get('token')
    const res = await fetch(`${process.env.API_URL}${url}`, {
        method: 'PUT',
        cache: 'no-store',
        headers: {
            "Content-Type": "application/json",
            'Accept': 'application/json',
            'Authorization': `Bearer ${token?.value}`
        }, body: JSON.stringify(body)
    })

    const data = await res.json()
    return data
}

export { getFetch, postFetch, deleteFetch, editFetch }