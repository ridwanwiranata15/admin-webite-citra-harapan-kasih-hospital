import Aside from "../components/aside";

const DetailSpecialist = () => {
    return (
        <>
            <Aside />
            <div className="p-4 sm:ml-64">

                {/* Header */}
                <div className="flex flex-wrap gap-4 mb-4">
                    <div className="p-4 rounded-lg bg-white w-full md:w-[810px] flex justify-between items-center">
                        <h1 className="font-bold text-2xl">Manage Specialists</h1>
                        <div className="hidden md:flex gap-4 items-center text-gray-700">
                            <p><i className="fa-solid fa-calendar"></i> 12 December 2024</p>
                            <i className="fa-solid fa-bell"></i>
                            <i className="fa-solid fa-magnifying-glass"></i>
                        </div>
                    </div>

                    {/* User Card */}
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

                {/* Specialist Detail Card */}
                <div className="shadow-md rounded-lg p-4 mb-2 bg-white">
                    <div className="flex flex-wrap justify-between items-center">

                        <div className="flex items-center">
                            <img src="./profile.png" alt="" className="rounded-full" width="50" />
                            <div className="ml-3">
                                <h1 className="font-bold">Penyakit dalam</h1>
                                <p className="font-bold text-red-500">Rp.123.000</p>
                            </div>
                        </div>

                        <p className="text-blue-600 font-extrabold mt-3 md:mt-0">Certified</p>

                        <p className="mt-3 md:mt-0">
                            <i className="fa-solid fa-user-doctor w-5"></i> 1.000 doctor
                        </p>

                        <div className="mt-3 md:mt-0">
                            <a href="detail-Specialist.html">
                                <button className="bg-yellow-300 text-yellow-600 font-bold p-1 px-2 rounded cursor-pointer">
                                    <i className="fa-solid fa-pen-to-square"></i>
                                </button>
                            </a>
                        </div>
                    </div>
                </div>

                {/* Latest Transactions */}
                <div className="bg-white p-4 rounded-lg mb-4">
                    <div className="flex justify-between mb-4">
                        <h1 className="font-bold">Latest transactions</h1>
                    </div>

                    {/* Transaction Card */}
                    <div className="shadow-md rounded-lg p-4 mb-2 bg-white">
                        <div className="flex justify-between">
                            <h1>Gender:</h1>
                            <p className="font-black">
                                <i className="fa-solid fa-mars w-5"></i> Male
                            </p>
                        </div>

                        <hr className="my-2 text-gray-200" />

                        <div className="flex flex-wrap justify-between items-center">
                            <div className="flex items-center">
                                <img src="./profile.png" alt="" className="rounded-full" width="50" />
                                <div className="ml-3">
                                    <h1 className="font-bold">Ridwan Wiranata</h1>
                                    <p>
                                        <i className="fa-solid fa-stethoscope w-5"></i> Cardiology
                                    </p>
                                </div>
                            </div>

                            <div className="text-center mt-3 md:mt-0">
                                <h1 className="font-bold">4.1/5</h1>
                                <p>
                                    <i className="fa-solid fa-star w-5" style={{ color: "#FFD43B" }}></i>
                                    Rating
                                </p>
                            </div>

                            <div className="text-center mt-3 md:mt-0">
                                <h1 className="font-bold">12 years</h1>
                                <p>Experience</p>
                            </div>

                            <div className="mt-3 md:mt-0">
                                <a href="detail-doctor.html">
                                    <button className="bg-blue-300 text-blue-600 font-bold p-1 px-2 rounded cursor-pointer">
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

export default DetailSpecialist;
