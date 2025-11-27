import Aside from "../components/aside";

const TransactionDetail = () => {
    return (
        <>
            <Aside />
            <div className="p-4 sm:ml-64">
                {/* HEADER */}
                <div className="flex flex-col md:flex-row gap-4 mb-4">
                    {/* Left Box */}
                    <div className="p-4 rounded-lg bg-white w-full md:flex-1 flex justify-between items-center shadow">
                        <h1 className="font-bold text-2xl">Transaction detail</h1>
                        <div className="hidden md:flex gap-4 items-center text-gray-700">
                            <p><i className="fa-solid fa-calendar"></i> 12 December 2024</p>
                            <i className="fa-solid fa-bell"></i>
                            <i className="fa-solid fa-magnifying-glass"></i>
                        </div>
                    </div>

                    {/* Right Profile */}
                    <div className="p-4 rounded-lg bg-white w-full md:w-1/3 flex items-center gap-4 shadow">
                        <img src="./profile.png" width="50" className="rounded-full" alt="Profile" />
                        <div>
                            <h2 className="text-lg font-bold">Ridwan</h2>
                            <p className="text-gray-600 text-sm">Admin</p>
                        </div>
                        <i className="fa-solid fa-arrow-right-from-bracket ml-auto"></i>
                    </div>
                </div>

                {/* TRANSACTION CARD */}
                <div className="flex flex-col sm:flex-row justify-between sm:items-center p-4 bg-white rounded-lg shadow">
                    <div className="flex items-center flex-col sm:flex-row">
                        <img src="./profile.png" className="rounded-xl w-20 h-20 object-cover" alt="Patient" />
                        <div className="sm:ml-3 mt-2 sm:mt-0 text-center sm:text-left">
                            <h1 className="font-bold">Ridwan Wiranata</h1>
                            <p>Laki laki</p>
                        </div>
                    </div>

                    <div className="flex items-center flex-col sm:flex-row mt-4 sm:mt-0">
                        <img src="./profile.png" className="rounded-xl w-20 h-20 object-cover" alt="Specialist" />
                        <div className="sm:ml-3 mt-2 sm:mt-0 text-center sm:text-left">
                            <h1 className="font-bold">Jantung</h1>
                            <p>Spesialis</p>
                        </div>
                    </div>

                    <div className="bg-orange-500 text-white rounded-full px-4 py-2 text-center mt-4 sm:mt-0">
                        Waiting
                    </div>
                </div>

                <div className="bg-red-600 text-white p-4 my-4 rounded-2xl flex">
                    <p>Maaf, dokter yang anda janjikan sedang ada keperluan. Silahkan pilih dokter lain yang tersedia</p>
                </div>
                <div className="bg-green-600 text-white p-4 my-4 rounded-2xl flex">
                    <p>Selamat, dokter yang anda janjikan di terima. Silahkan datang sesuai jadwal yang di tentukan</p>
                </div>

                <div className="flex flex-col md:flex-row justify-between my-2.5 gap-4">
                    {/* Doctor List */}
                    <div className="p-3.5 bg-white w-full md:w-[700px] rounded-2xl shadow">
                        <div className="flex justify-between">
                            <div className="flex items-center">
                                <img src="./profile.png" alt="Doctor" className="rounded-full" width="50px" />
                                <div className="ml-3">
                                    <h1 className="font-bold">Ridwan Wiranata</h1>
                                    <p className="flex items-center gap-1 text-gray-600">
                                        <i className="fa-solid fa-stethoscope w-5"></i> Cardiology
                                    </p>
                                </div>
                            </div>
                            <div className="text-right">
                                <h1 className="font-bold">12 years</h1>
                                <h1 className="text-gray-600">Experience</h1>
                            </div>
                        </div>

                        <div className="border border-gray-200 mt-3 p-4 rounded-2xl">
                            <div className="flex justify-between my-3">
                                <p className="font-bold text-gray-400"><i className="fa-solid fa-calendar w-5"></i>Date</p>
                                <p className="font-bold">20 Maret 2025</p>
                            </div>
                            <div className="flex justify-between my-3">
                                <p className="font-bold text-gray-400"><i className="fa-solid fa-clock w-5"></i>Time</p>
                                <p className="font-bold">10:30</p>
                            </div>
                            <div className="flex justify-between my-3">
                                <p className="font-bold text-gray-400"><i className="fa-solid fa-cash-register w-5"></i>Price</p>
                                <p className="font-bold">Rp 400.000</p>
                            </div>
                            <div className="flex justify-between my-3">
                                <p className="font-bold text-gray-400"><i className="fa-solid fa-cash-register w-5"></i>Tax 11%</p>
                                <p className="font-bold">Rp 11.000</p>
                            </div>
                            <hr />
                            <div className="flex justify-between my-3">
                                <p className="font-bold text-gray-400"><i className="fa-solid fa-cash-register w-5"></i>Grand total</p>
                                <p className="font-bold">Rp 411.000</p>
                            </div>
                        </div>

                        <div className="mt-4">
                            <h1 className="font-bold text-2xl my-4">Proof Payment</h1>
                            <img src="./profile.png" alt="Payment Proof" className="rounded-2xl w-48 h-48 object-cover" />
                            <button className="p-3 bg-blue-600 text-white rounded-2xl w-full font-bold cursor-pointer my-3">
                                Approve
                            </button>
                            <button className="p-3 bg-red-300 text-red-600 rounded-2xl w-full font-bold cursor-pointer my-3">
                                Rejected
                            </button>
                        </div>
                    </div>

                    {/* Hospital Detail */}
                    <div className="p-3.5 bg-white w-full md:w-[500px] rounded-2xl shadow h-[400px]">
                        <h1 className="font-bold">Hospital Detail</h1>
                        <div className="flex flex-col md:flex-row justify-between items-center my-2.5 gap-4">
                            <div className="flex items-center">
                                <img src="./profile.png" alt="Hospital" className="rounded-full" width="50px" />
                                <div className="ml-3">
                                    <h1 className="font-bold">Nama Rumah Sakit</h1>
                                    <p className="flex items-center gap-1 text-gray-600">
                                        <i className="fa-solid fa-map"></i> Lokasi
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="w-full md:w-auto">
                            <iframe
                                title="Hospital Location"
                                className="rounded-xl w-full md:w-64 h-40 md:h-48"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63429.30984180915!2d107.0027421944935!3d-6.479585789066989!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69bc0d7468736b%3A0x401576d14fed560!2sJonggol%2C%20Kec.%20Jonggol%2C%20Kabupaten%20Bogor%2C%20Jawa%20Barat!5e0!3m2!1sid!2sid!4v1764228810759!5m2!1sid!2sid"
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                        </div>
                        <div className="my-3 font-bold">
                            <p>Jonggol, Kec. Jonggol, Kabupaten Bogor, Jawa Barat</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default TransactionDetail;