import { Link } from "react-router-dom";
import Aside from "../components/aside";

const Specialists = () => {
    return (
        <>
        <Aside/>
        <div class="p-4 sm:ml-64">
            <div class="flex flex-wrap gap-4 mb-4">
                <div class="p-4 rounded-lg bg-white w-[810px] flex justify-between items-center">
                    <h1 class="font-bold text-2xl">Manage Specialists</h1>
                    <div class="hidden md:flex gap-4 items-center text-gray-700">
                        <p><i class="fa-solid fa-calendar"></i> 12 December 2024</p>
                        <i class="fa-solid fa-bell"></i>
                        <i class="fa-solid fa-magnifying-glass"></i>
                    </div>
                </div>

                <div class="p-4 rounded-lg bg-white w-full md:w-1/3 flex items-center gap-4">
                    <img src="./profile.png" width="50" class="rounded-full"/>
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
                <div class="flex justify-between mb-4">
                    <div class="">
                        <h1 class="font-bold ">All Specialists</h1>
                        <p><i class="fa-solid fa-stethoscope w-5"></i> 0 total Specialists</p>
                    </div>
                    <div class="">
                        <button class="bg-blue-600 text-white p-2 rounded cursor-pointer"> + Add Specialist</button>
                    </div>
                </div>

                <div class="shadow-md rounded-lg p-4 mb-2">
                    <div class="flex justify-between ">
                        <div class="flex">
                            <img src="./profile.png" alt="" class="rounded-full" width="50px"/>
                                <div class="ml-3">
                                    <h1 class="font-bold">Penyakit dalam</h1>
                                    <p class="font-bold text-red-500">Rp.123.000</p>
                                </div>
                        </div>
                        <div class="">
                            <p class="text-blue-600 font-extrabold mt-3.5">Certified</p>
                        </div>
                        <div class="">
                            <p class="mt-3.5"><i class="fa-solid fa-user-doctor w-5"></i> 1.000 doctor</p>
                        </div>
                        <div class="mt-3">
                            <Link to={"/specialists/detail"}>
                                <button class="bg-blue-300 text-blue-600 font-bold p-1 rounded cursor-pointer"><i class="fa-solid fa-eye w-5"></i></button>
                            </Link>
                        </div>
                    </div>
                </div>

            </div>
        </div></>
    );
}

export default Specialists;