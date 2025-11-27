import { Link } from "react-router-dom";

const Aside = () => {
    return (<> {/* Toggle Button */}
        <button
            data-drawer-target="default-sidebar"
            data-drawer-toggle="default-sidebar"
            aria-controls="default-sidebar"
            type="button"
            className="text-heading bg-transparent border border-transparent hover:bg-neutral-secondary-medium focus:ring-4 focus:ring-neutral-tertiary font-medium rounded-base ms-3 mt-3 text-sm p-2 inline-flex sm:hidden"
        >
            <svg className="w-6 h-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <path stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="M5 7h14M5 12h14M5 17h10" />
            </svg>
        </button>

        {/* Sidebar */}
        <aside
            id="default-sidebar"
            className="fixed top-0 left-0 z-40 w-64 h-full transition-transform -translate-x-full sm:translate-x-0 bg-blue-700 text-white"
            aria-label="Sidebar"
        >
            <div className="h-full px-3 py-4 overflow-y-auto">

                <div className="mb-5 text-center">
                    <img src="./logo.png" alt="" width="100" className="rounded-full mx-auto mb-4" />
                    <h1 className="font-bold text-lg">Citra Harapan Kasih</h1>
                </div>

                <ul className="space-y-2 font-medium">
                    <li>
                        <Link to={"/dashboard"} className="flex items-center p-2 hover:bg-blue-500 rounded-md">
                            <i className="fa-solid fa-chart-pie w-5"></i>
                            <span className="ms-3">Dashboard</span>
                        </Link>
                    </li>
                    <li>
                        <Link to={"/doctors"} className="flex items-center p-2 hover:bg-blue-500 rounded-md">
                            <i className="fa-solid fa-user-doctor w-5"></i>
                            <span className="ms-3">Doctor</span>
                        </Link>
                    </li>
                    <li>
                        <Link to={"/specialists"} className="flex items-center p-2 hover:bg-blue-500 rounded-md">
                            <i className="fa-solid fa-stethoscope w-5"></i>
                            <span className="ms-3">Specialists</span>
                        </Link>
                    </li>
                    <li>
                        <Link to={"/hospitals"} className="flex items-center p-2 hover:bg-blue-500 rounded-md">
                            <i className="fa-solid fa-hospital w-5"></i>
                            <span className="ms-3">Hospital</span>
                        </Link>
                    </li>
                    <li>
                        <Link to={'/transactions'} className="flex items-center p-2 hover:bg-blue-500 rounded-md">
                            <i className="fa-solid fa-money-bill w-5"></i>
                            <span className="ms-3">Transactions</span>
                        </Link>
                    </li>
                    <li>
                        <a href="#" className="flex items-center p-2 hover:bg-blue-500 rounded-md">
                            <i className="fa-solid fa-right-from-bracket w-5"></i>
                            <span className="ms-3">Sign out</span>
                        </a>
                    </li>
                </ul>
            </div>
        </aside></>);
}

export default Aside;