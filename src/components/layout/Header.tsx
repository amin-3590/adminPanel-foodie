'use client'

import { logout } from "@/actions/auth";
import AuthContext from "@/context/AuthContext";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useContext } from "react";
import { toast } from "react-toastify";

export default function Header() {
    const { user, logoutContext } = useContext(AuthContext)
    const router = useRouter()

    return (
        <header className="navbar text-center navbar-dark sticky-top bg-dark flex-md-nowrap p-1 shadow">
            <Link className="navbar-brand col-md-3 col-lg-2" href="/">Foodie</Link>
            <button className="navbar-toggler position-absolute d-md-none collapsed" type="button" data-bs-toggle="collapse"
                data-bs-target="#sidebarMenu" aria-controls="sidebarMenu" aria-expanded="false"
                aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
            </button>
            <div className="w-100"></div>
            <div className="navbar-nav">
                <div className="nav-item text-nowrap d-flex align-items-center">
                    {user && (
                        <>
                            <span className="nav-link">{user.name}</span>
                            <a className="nav-link px-3 cursor-pointer" onClick={async () => {
                                await logout();
                                router.push('/login');
                                toast.success("خروج شما انجام شد")
                                logoutContext();
                            }}>
                                خروج
                            </a>
                        </>
                    )}
                </div>
            </div>
        </header >
    );
}