import Aside from "../components/aside";

const Dashboard = () => {
    return (
        <>
           <Aside/>
            {/* Main Content */}
            <div className="p-4 sm:ml-64">
                {/* Header Section */}
                <div className="flex flex-wrap gap-4 mb-4">
                    <div className="p-4 rounded-lg bg-white w-full md:w-[810px] flex justify-between items-center">
                        <h1 className="font-bold text-2xl">Dashboard Overview</h1>
                        <div className="hidden md:flex gap-4 items-center text-gray-700">
                            <p><i className="fa-solid fa-calendar"></i> 12 December 2024</p>
                            <i className="fa-solid fa-bell"></i>
                            <i className="fa-solid fa-magnifying-glass"></i>
                        </div>
                    </div>

                    <div className="p-4 rounded-lg bg-white w-full md:w-1/3 flex items-center gap-4">
                        <img src="./profile.png" width="50" className="rounded-full" />
                        <div>
                            <h2 className="text-lg font-bold">Ridwan</h2>
                            <p className="text-gray-600 text-sm">Admin</p>
                        </div>
                        <div className="ml-auto">
                            <i className="fa-solid fa-arrow-right-from-bracket"></i>
                        </div>
                    </div>
                </div>

                {/* Revenue Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="bg-blue-700 text-white p-4 rounded-lg">
                        <p><i className="fa-solid fa-money-bill bg-amber-600 p-2 rounded-full"></i> Total Revenue</p>
                        <h1 className="text-3xl font-bold mt-2">Rp. 123.000.000</h1>
                        <hr className="my-2 text-gray-200" />
                        <p>Last Updated today</p>
                    </div>

                    <div className="bg-blue-700 text-white p-4 rounded-lg">
                        <p><i className="fa-solid fa-money-bill bg-amber-600 p-2 rounded-full"></i> Total Revenue</p>
                        <h1 className="text-3xl font-bold mt-2">Rp. 123.000.000</h1>
                        <hr className="my-2 text-gray-200" />
                        <p>Last Updated today</p>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                    <div className="bg-white p-4 rounded-lg">
                        <p className="mb-2 font-semibold">
                            <i className="fa-solid fa-user-doctor bg-blue-100 text-blue-500 mr-3 p-2 rounded-full"></i>
                            Total Doctor
                        </p>
                        <h1 className="text-2xl font-bold">123.000.000</h1>
                        <hr className="my-2 text-gray-200" />
                        <p>Last Updated today</p>
                    </div>

                    <div className="bg-white p-4 rounded-lg">
                        <p className="mb-2 font-semibold">
                            <i className="fa-solid fa-stethoscope bg-blue-100 text-blue-500 mr-3 p-2 rounded-full"></i>
                            Total Specialists
                        </p>
                        <h1 className="text-2xl font-bold">123.000.000</h1>
                        <hr className="my-2 text-gray-200" />
                        <p>Last Updated today</p>
                    </div>

                    <div className="bg-white p-4 rounded-lg">
                        <p className="mb-2 font-semibold">
                            <i className="fa-solid fa-hospital bg-blue-100 text-blue-500 mr-3 p-2 rounded-full"></i>
                            Total Hospitals
                        </p>
                        <h1 className="text-2xl font-bold">123.000.000</h1>
                        <hr className="my-2 text-gray-200" />
                        <p>Last Updated today</p>
                    </div>
                </div>

                {/* Transaction Section */}
                <div className="bg-white p-4 rounded-lg mb-4">
                    <h1 className="font-bold mb-4">Total Transaction</h1>
                    <div className="flex justify-between">
                        <p className="text-2xl font-bold">8.000</p>
                        <p>Last updated today</p>
                    </div>
                    <hr className="my-2 text-gray-200" />

                    <h1 className="font-bold my-2">Recent Transaction</h1>
                    <div className="shadow-md rounded-lg p-4 mb-2">
                        <div className="flex justify-between">
                            <div className="flex">
                                <img src="./profile.png" alt="" className="rounded-full" width="50" />
                                <div className="ml-3">
                                    <h1 className="font-bold">Ridwan Wiranata</h1>
                                    <p><i className="fa-solid fa-stethoscope w-5"></i> Cardiology</p>
                                </div>
                            </div>

                            <div>
                                <h1>4.1/5</h1>
                                <p><i className="fa-solid fa-star w-5" style={{ color: "#FFD43B" }}></i> Rating</p>
                            </div>

                            <div>
                                <h1 className="font-bold">12 years</h1>
                                <p>Experience</p>
                            </div>

                            <div className="mt-3">
                                <a href="detail-doctor.html">
                                    <button className="bg-blue-300 text-blue-600 font-bold p-1 rounded cursor-pointer">
                                        <i className="fa-solid fa-eye w-5"></i>
                                    </button>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </>
    );
};

export default Dashboard;
