export default function About() {
    return (<>
        <section id="about" class="mt-50 w-full bg-[#FFF7F2] py-16 px-4">
            <div class="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">

                {/* <!-- Left Content --> */}
                <div class="lg:w-1/2 text-center lg:text-left">
                    <h2 class="text-3xl md:text-4xl font-bold text-[#f5761a] mb-4">
                        About Sammunat
                    </h2>

                    <p class="text-gray-700 leading-relaxed mb-4">
                        Sammunat is a modern digital solutions company specializing in
                        website design, development, and AI-powered user experiences.
                        We help businesses grow by building fast, scalable, and
                        visually appealing digital products.
                    </p>

                    <p class="text-gray-700 leading-relaxed mb-6">
                        Our mission is to transform ideas into impactful digital
                        solutions using the latest technologies and industry best
                        practices.
                    </p>

                    <a
                        href="#contact"
                        class="inline-block bg-[#f5761a] text-white px-6 py-3 rounded-md font-semibold hover:bg-[#9C6039] transition"
                    >
                        Contact Us
                    </a>
                </div>

                {/* <!-- Right Image / Illustration --> */}
                <div class="lg:w-1/2 flex justify-center">
                    <img
                        src="https://cdn-icons-png.flaticon.com/512/4661/4661320.png"
                        alt="About Illustration"
                        class="w-72 md:w-96"
                    />
                </div>

            </div>
        </section>

    </>)
}