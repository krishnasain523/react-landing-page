import Nav from "../navbar"
import "./Hero.css"
export default function Hero() {
    return (
        <>
            
            <main id="home" className="main flex flex-wrap lg:flex-nowrap">
                <div className="title font-sans p-2 md:p-10">
                    <h1 className="text-black text-2xl  sm:text-4xl text-start  md:text-4xl md:text-center lg:text-start pt-15 lg:text-5xl font-bold leading-snug">Empowering Digital Innovation with Sammunat</h1>
                    <p className="mt-5 sm:mt-6 lg:mt-3">We build modern, scalable, and reliable digital solutions for growing businesses.</p>
                    <button className="shopbtn">Get Started</button>
                    <button className="categorybtn ">our services</button>

                </div>
                <div className=" md:h-100 md:w-400  rounded-xl mt-20">
                    <img src="./public/images/inovation.jpg" alt="inovation" className="md:p-15 lg:p-5 rounded-xl" />
                </div>
            </main>
        </>
    )
}