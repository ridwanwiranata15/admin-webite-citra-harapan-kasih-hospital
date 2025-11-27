import { Link } from "react-router-dom";
import Aside from "../components/aside";

const Transactions = () => {
    return (
        <>
            <Aside />
            <div className="p-4 sm:ml-64">
                {/* HEADER */}
                <div className="flex flex-col md:flex-row gap-4 mb-4">
                    {/* Left Box */}
                    <div className="p-4 rounded-lg bg-white w-full md:flex-1 flex justify-between items-center">
                        <h1 className="font-bold text-2xl">Manage Hospitals</h1>
                        <div className="hidden md:flex gap-4 items-center text-gray-700">
                            <p><i className="fa-solid fa-calendar"></i> 12 December 2024</p>
                            <i className="fa-solid fa-bell"></i>
                            <i className="fa-solid fa-magnifying-glass"></i>
                        </div>
                    </div>

                    {/* Right Profile */}
                    <div className="p-4 rounded-lg bg-white w-full md:w-1/3 flex items-center gap-4">
                        <img src="./profile.png" width="50" className="rounded-full" alt="Profile" />
                        <div>
                            <h2 className="text-lg font-bold">Ridwan</h2>
                            <p className="text-gray-600 text-sm">Admin</p>
                        </div>
                        <i className="fa-solid fa-arrow-right-from-bracket ml-auto"></i>
                    </div>
                </div>

                {/* TRANSACTION CARD */}
                <div className="bg-white p-4 rounded-lg mb-4">
                    {/* Top Title */}
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-4">
                        <div>
                            <h1 className="font-bold">All Transactions</h1>
                            <p><i className="fa-solid fa-stethoscope w-5"></i> 0 total Transaction</p>
                        </div>
                    </div>

                    {/* Transaction Box - Waiting */}
                    <div className="shadow-md rounded-lg p-4 my-5">
                        {/* Hospital Item */}
                        <div className="flex flex-col sm:flex-row justify-between sm:items-center border-b pb-4 mb-4">
                            <div className="flex items-center flex-col sm:flex-row">
                                <img src="./profile.png" className="rounded-xl w-20 h-20 object-cover" alt="Hospital" />
                                <div className="sm:ml-3 mt-2 sm:mt-0 text-center sm:text-left">
                                    <h1 className="font-bold">Bimoo Hospital</h1>
                                    <p>Semarang</p>
                                </div>
                            </div>

                            <div className="flex items-center flex-col sm:flex-row mt-4 sm:mt-0">
                                <img src="./profile.png" className="rounded-xl w-20 h-20 object-cover" alt="Doctor" />
                                <div className="sm:ml-3 mt-2 sm:mt-0 text-center sm:text-left">
                                    <h1 className="font-bold">Bimoo Hospital</h1>
                                    <p>Semarang</p>
                                </div>
                            </div>

                            <div className="bg-orange-500 text-white rounded-full px-4 py-2 text-center mt-4 sm:mt-0">
                                Waiting
                            </div>
                        </div>

                        {/* Stats Grid */}
                        <div className="flex flex-col md:flex-row justify-between w-full p-4 gap-4">
                            <div className="flex items-center p-3 rounded-lg bg-white shadow-md w-full md:w-auto">
                                <div className="flex items-center justify-center text-xl bg-blue-600 text-white rounded-full p-3 mr-3 w-12 h-12">
                                    <i className="fa-solid fa-user-doctor"></i>
                                </div>
                                <div>
                                    <p className="font-bold">0</p>
                                    <p className="text-sm text-gray-600">Name specialist</p>
                                </div>
                            </div>

                            <div className="flex items-center p-3 rounded-lg bg-white shadow-md w-full md:w-auto">
                                <div className="flex items-center justify-center text-xl bg-blue-600 text-white rounded-full p-3 mr-3 w-12 h-12">
                                    <i className="fa-solid fa-stethoscope"></i>
                                </div>
                                <div>
                                    <p className="font-bold">0</p>
                                    <p className="text-sm text-gray-600">Appointment Schedule</p>
                                </div>
                            </div>

                            <div className="flex items-center w-full md:w-auto">
                                <button className="bg-blue-500 text-white rounded-full px-4 py-2 w-full text-center hover:bg-blue-600 transition duration-150">
                                    Detail
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Transaction Box - Approved */}
                    <div className="shadow-md rounded-lg p-4 my-5">
                        {/* Hospital Item */}
                        <div className="flex flex-col sm:flex-row justify-between sm:items-center border-b pb-4 mb-4">
                            <div className="flex items-center flex-col sm:flex-row">
                                <img src="./profile.png" className="rounded-xl w-20 h-20 object-cover" alt="Hospital" />
                                <div className="sm:ml-3 mt-2 sm:mt-0 text-center sm:text-left">
                                    <h1 className="font-bold">Bimoo Hospital</h1>
                                    <p>Semarang</p>
                                </div>
                            </div>

                            <div className="flex items-center flex-col sm:flex-row mt-4 sm:mt-0">
                                <img src="./profile.png" className="rounded-xl w-20 h-20 object-cover" alt="Doctor" />
                                <div className="sm:ml-3 mt-2 sm:mt-0 text-center sm:text-left">
                                    <h1 className="font-bold">Bimoo Hospital</h1>
                                    <p>Semarang</p>
                                </div>
                            </div>

                            <div className="bg-green-500 text-white rounded-full px-4 py-2 text-center mt-4 sm:mt-0">
                                Approved
                            </div>
                        </div>

                        {/* Stats Grid */}
                        <div className="flex flex-col md:flex-row justify-between w-full p-4 gap-4">
                            <div className="flex items-center p-3 rounded-lg bg-white shadow-md w-full md:w-auto">
                                <div className="flex items-center justify-center text-xl bg-blue-600 text-white rounded-full p-3 mr-3 w-12 h-12">
                                    <i className="fa-solid fa-user-doctor"></i>
                                </div>
                                <div>
                                    <p className="font-bold">0</p>
                                    <p className="text-sm text-gray-600">Name specialist</p>
                                </div>
                            </div>

                            <div className="flex items-center p-3 rounded-lg bg-white shadow-md w-full md:w-auto">
                                <div className="flex items-center justify-center text-xl bg-blue-600 text-white rounded-full p-3 mr-3 w-12 h-12">
                                    <i className="fa-solid fa-stethoscope"></i>
                                </div>
                                <div>
                                    <p className="font-bold">0</p>
                                    <p className="text-sm text-gray-600">Appointment Schedule</p>
                                </div>
                            </div>

                            <div className="flex items-center w-full md:w-auto">
                                <Link to={'/transaction/detail'}>
                                    <button className="bg-blue-500 text-white rounded-full px-4 py-2 w-full text-center hover:bg-blue-600 transition duration-150">
                                        Detail
                                    </button>
                                </Link>
                                
                            </div>
                        </div>
                    </div>

                    {/* Transaction Box - Rejected */}
                    <div className="shadow-md rounded-lg p-4 my-5">
                        {/* Hospital Item */}
                        <div className="flex flex-col sm:flex-row justify-between sm:items-center border-b pb-4 mb-4">
                            <div className="flex items-center flex-col sm:flex-row">
                                <img src="./profile.png" className="rounded-xl w-20 h-20 object-cover" alt="Hospital" />
                                <div className="sm:ml-3 mt-2 sm:mt-0 text-center sm:text-left">
                                    <h1 className="font-bold">Bimoo Hospital</h1>
                                    <p>Semarang</p>
                                </div>
                            </div>

                            <div className="flex items-center flex-col sm:flex-row mt-4 sm:mt-0">
                                <img src="./profile.png" className="rounded-xl w-20 h-20 object-cover" alt="Doctor" />
                                <div className="sm:ml-3 mt-2 sm:mt-0 text-center sm:text-left">
                                    <h1 className="font-bold">Bimoo Hospital</h1>
                                    <p>Semarang</p>
                                </div>
                            </div>

                            <div className="bg-red-500 text-white rounded-full px-4 py-2 text-center mt-4 sm:mt-0">
                                Rejected
                            </div>
                        </div>

                        {/* Stats Grid */}
                        <div className="flex flex-col md:flex-row justify-between w-full p-4 gap-4">
                            <div className="flex items-center p-3 rounded-lg bg-white shadow-md w-full md:w-auto">
                                <div className="flex items-center justify-center text-xl bg-blue-600 text-white rounded-full p-3 mr-3 w-12 h-12">
                                    <i className="fa-solid fa-user-doctor"></i>
                                </div>
                                <div>
                                    <p className="font-bold">0</p>
                                    <p className="text-sm text-gray-600">Name specialist</p>
                                </div>
                            </div>

                            <div className="flex items-center p-3 rounded-lg bg-white shadow-md w-full md:w-auto">
                                <div className="flex items-center justify-center text-xl bg-blue-600 text-white rounded-full p-3 mr-3 w-12 h-12">
                                    <i className="fa-solid fa-stethoscope"></i>
                                </div>
                                <div>
                                    <p className="font-bold">0</p>
                                    <p className="text-sm text-gray-600">Appointment Schedule</p>
                                </div>
                            </div>

                            <div className="flex items-center w-full md:w-auto">
                                <button className="bg-blue-500 text-white rounded-full px-4 py-2 w-full text-center hover:bg-blue-600 transition duration-150">
                                    Detail
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Transactions;