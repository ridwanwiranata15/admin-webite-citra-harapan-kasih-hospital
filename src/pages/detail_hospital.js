import Aside from "../components/aside";

const DetailHospital = () => {
    return (
        <>
            <Aside />
            <div className="p-4 sm:ml-64">
                <div className="flex flex-wrap gap-4 mb-4">
                    <div className="p-4 rounded-lg bg-white w-[810px] flex justify-between items-center">
                        <h1 className="font-bold text-2xl">Manage Hospitals</h1>
                        <div className="hidden md:flex gap-4 items-center text-gray-700">
                            <p><i className="fa-solid fa-calendar"></i> 12 December 2024</p>
                            <i className="fa-solid fa-bell"></i>
                            <i className="fa-solid fa-magnifying-glass"></i>
                        </div>
                    </div>

                    <div className="p-4 rounded-lg bg-white w-full md:w-1/3 flex items-center gap-4">
                        <img src="./profile.png" width="50" className="rounded-full" alt="Profile" />
                        <div>
                            <h2 className="text-lg font-bold">Ridwan</h2>
                            <p className="text-gray-600 text-sm">Admin</p>
                        </div>
                        <div className="ml-auto">
                            <i className="fa-solid fa-arrow-right-from-bracket"></i>
                        </div>
                    </div>
                </div>

                <div className="shadow-md rounded-lg p-2 sm:p-4 bg-white">
                    <div className="flex justify-between items-start flex-col sm:flex-row sm:items-center p-2 rounded-lg mb-4 border-b sm:border-b-0 pb-3">
                        <div className="flex flex-col sm:flex-row items-start sm:items-center mb-3 sm:mb-0">
                            <div className="w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0">
                                <img src="./profile.png" alt="Hospital" className="rounded-2xl w-full h-full object-cover" />
                            </div>
                            <div className="ml-0 sm:ml-3.5 mt-2 sm:mt-0">
                                <h1 className="font-bold">Bimoo Hospital</h1>
                                <p>Semarang</p>
                            </div>
                        </div>
                        <div className="order-3 sm:order-2 mb-3 sm:mb-0">
                            <p className="font-bold text-blue-500">Certified</p>
                        </div>
                        <div className="flex gap-2 order-2 sm:order-3">
                            <button className="bg-yellow-300 text-yellow-600 p-2 rounded cursor-pointer font-bold text-sm">
                                Edit
                            </button>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between my-2.5 gap-4">
                    <div className="p-3.5 bg-white w-full md:w-[700px] rounded-2xl">
                        <h1 className="font-bold py-3.5">Doctor List</h1>
                        <hr className="py-3.5 text-gray-400" />

                        <div>
                            <div className="flex items-center">
                                <img src="./profile.png" alt="Doctor" className="rounded-full" width="50px" />
                                <div className="ml-3">
                                    <h1 className="font-bold">Ridwan Wiranata</h1>
                                    <p className="flex items-center gap-1">
                                        <i className="fa-solid fa-stethoscope w-5"></i> Cardiology
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="p-3.5 bg-white w-full md:w-[500px] rounded-2xl">
                        <h1 className="font-bold">Specialist List</h1>

                        <button className="bg-blue-600 text-white font-bold p-[10px] my-3 w-full rounded cursor-pointer">
                            Add Specialist
                        </button>

                        <div className="flex justify-between items-center">
                            <div className="flex items-center">
                                <img src="./profile.png" alt="Specialist" className="rounded-full" width="50px" />
                                <div className="ml-3">
                                    <h1 className="font-bold">Ridwan Wiranata</h1>
                                    <p className="flex items-center gap-1">
                                        <i className="fa-solid fa-stethoscope w-5"></i> Cardiology
                                    </p>
                                </div>
                            </div>

                            <div className="bg-red-200 p-3 w-[40px] rounded cursor-pointer flex justify-center items-center">
                                <i className="fa-solid fa-trash text-red-600"></i>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default DetailHospital;