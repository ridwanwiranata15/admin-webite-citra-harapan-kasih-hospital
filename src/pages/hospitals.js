import { Link } from "react-router-dom";
import Aside from "../components/aside";

const Hospitals = () => {
    return (<>
        <Aside />
        <div class="p-4 sm:ml-64">
            <div class="flex flex-wrap gap-4 mb-4">
                <div class="p-4 rounded-lg bg-white w-[810px] flex justify-between items-center">
                    <h1 class="font-bold text-2xl">Manage Hospitals</h1>
                    <div class="hidden md:flex gap-4 items-center text-gray-700">
                        <p><i class="fa-solid fa-calendar"></i> 12 December 2024</p>
                        <i class="fa-solid fa-bell"></i>
                        <i class="fa-solid fa-magnifying-glass"></i>
                    </div>
                </div>

                <div class="p-4 rounded-lg bg-white w-full md:w-1/3 flex items-center gap-4">
                    <img src="./profile.png" width="50" class="rounded-full" />
                    <div>
                        <h2 class="text-lg font-bold">Ridwan</h2>
                        <p class="text-gray-600 text-sm">Admin</p>
                    </div>
                    <div class="ml-auto">
                        <i class="fa-solid fa-arrow-right-from-bracket"></i>
                    </div>
                </div>
            </div>




            <div class="bg-white p-4 rounded-lg mb-4">
                <div class="flex justify-between mb-4 flex-col sm:flex-row sm:items-center">
                    <div class="mb-2 sm:mb-0">
                        <h1 class="font-bold ">All Doctors</h1>
                        <p><i class="fa-solid fa-stethoscope w-5"></i> 0 total Doctors</p>
                    </div>
                    <div class="">
                        <button class="bg-blue-600 text-white p-2 rounded cursor-pointer w-full sm:w-auto"> + Add Doctor</button>
                    </div>
                </div>

                
                <div class="shadow-md rounded-lg p-2 sm:p-4">
                    <div
                        class="flex justify-between items-start flex-col sm:flex-row sm:items-center p-2 rounded-lg mb-4 border-b sm:border-b-0 pb-3">
                        <div class="flex flex-col sm:flex-row items-start sm:items-center mb-3 sm:mb-0">
                            <div class="w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0">
                                <img src="./profile.png" alt="" class="rounded-2xl w-full h-full object-cover" />
                            </div>
                            <div class="ml-0 sm:ml-3.5 mt-2 sm:mt-0">
                                <h1 class="font-bold">Bimoo Hospital</h1>
                                <p>Semarang</p>
                            </div>
                        </div>
                        <div class="order-3 sm:order-2 mb-3 sm:mb-0">
                            <p class="font-bold text-blue-500">Certified</p>
                        </div>
                        <div class="flex gap-2 order-2 sm:order-3">
                            <Link to={"/hospital/detail"}>
                               
                            <button class="bg-blue-300 text-blue-600 p-2 rounded cursor-pointer font-bold text-sm">Detail</button>
                            </Link>
                            <button
                                class="bg-yellow-300 text-yellow-600 p-2 rounded cursor-pointer font-bold text-sm">Edit</button>
                        </div>
                    </div>

                    <div class="flex flex-wrap justify-around">
                        <div class="flex p-3.5 w-full sm:w-1/3 md:w-1/4 lg:w-1/5 border-b sm:border-r sm:border-b-0">
                            <i
                                class="fa-solid fa-user-doctor text-xl bg-blue-600 text-white rounded p-3 mr-3 rounded-full flex-shrink-0"></i>
                            <div class="">
                                <p class="font-bold">0</p>
                                <h1 class="text-sm">Total Doctor</h1>
                            </div>
                        </div>
                        <div class="flex p-3.5 w-full sm:w-1/3 md:w-1/4 lg:w-1/5 border-b sm:border-r sm:border-b-0">
                            <i
                                class="fa-solid fa-stethoscope text-xl bg-blue-600 text-white rounded p-3 mr-3 rounded-full flex-shrink-0"></i>
                            <div class="">
                                <p class="font-bold">0</p>
                                <h1 class="text-sm">Total Specialists</h1>
                            </div>
                        </div>
                        <div class="flex p-3.5 w-full sm:w-1/3 md:w-1/4 lg:w-1/5">
                            <i
                                class="fa-solid fa-phone text-xl bg-blue-600 text-white rounded p-3 mr-3 rounded-full flex-shrink-0"></i>
                            <div class="">
                                <p class="font-bold">0</p>
                                <h1 class="text-sm">Phone number</h1>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div></>);
}

export default Hospitals;