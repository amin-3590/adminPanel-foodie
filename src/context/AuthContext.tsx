'use client'

import { me } from "@/actions/auth";
import { createContext, useEffect, useState } from "react";

export interface userContextType {
    id?: number,
    name?: string,
}


interface CreateContextType {
    user: userContextType | null;
    loginContext: (user: userContextType) => void;
    logoutContext: () => void
}

const AuthContext = createContext<CreateContextType>({
    user: null,
    loginContext: () => { },
    logoutContext: () => { }
})

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<userContextType | null>(null)

    useEffect(() => {
        const checkUserLoggin = async () => {
            const data = await me()

            if (data) {
                setUser(data)
            } else {
                setUser(null);
            }
        }

        checkUserLoggin();
    }, [])

    const loginContext = (user: userContextType) => {
        setUser(user)
    }

    const logoutContext = () => {
        setUser(null)
    }

    return (
        <AuthContext.Provider value={{ user, loginContext, logoutContext }}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthContext