import Link from "next/link";

export default function Header() {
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
                    <span className="nav-link">علی شیخ</span>
                    <a className="nav-link px-3 cursor-pointer">خروج</a>
                </div>
            </div>
        </header>
    );
}