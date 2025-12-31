export default function Footer() {
    return (
        <section
            id="contact"
            className="w-full bg-[#f5761a] py-20 px-4"
        >
            <div className="max-w-7xl mx-auto">

                {/* Heading */}
                <div className="text-center mb-14">
                    <h2 className="text-3xl md:text-4xl font-bold text-white">
                        Contact Us
                    </h2>
                    <p className="text-white/90 mt-3">
                        Our team is ready to assist you with any of your needs
                    </p>
                </div>

                {/* Content */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

                    {/* Left Image */}
                    <div className="flex justify-center">
                        <img
                            src="https://images.unsplash.com/photo-1521791136064-7986c2920216"
                            alt="Office"
                            className="w-full max-w-sm rounded-2xl shadow-lg"
                        />
                    </div>

                    {/* Right Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                        {/* Phone */}
                        <div className="bg-white rounded-xl p-6 text-center hover:scale-105 transition">
                            <p className="text-gray-500 mb-2">Phone</p>
                            <h3 className="font-semibold text-gray-800">
                                +971 588749689
                            </h3>
                        </div>

                        {/* Website */}
                        <div className="bg-white rounded-xl p-6 text-center hover:scale-105 transition">
                            <p className="text-gray-500 mb-2">Website</p>
                            <h3 className="font-semibold text-gray-800">
                                www.sammunat.com
                            </h3>
                        </div>

                        {/* Email */}
                        <div className="bg-white rounded-xl p-6 text-center hover:scale-105 transition">
                            <p className="text-gray-500 mb-2">Email</p>
                            <h3 className="font-semibold text-gray-800">
                                contact@sammunat.com
                            </h3>
                        </div>

                        {/* Address */}
                        <div className="bg-white rounded-xl p-6 text-center hover:scale-105 transition">
                            <p className="text-gray-500 mb-2">Address</p>
                            <h3 className="font-semibold text-gray-800 text-sm">
                                127 N Higgins Ave Ste 307d, Missoula, MT 59802, USA
                            </h3>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
}
