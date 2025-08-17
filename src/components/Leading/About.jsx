import React, { useEffect } from 'react';
import { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";
import AOS from "aos";
import "aos/dist/aos.css";
const About = () => {
    const { theme } = useContext(ThemeContext);

    useEffect(() => {
        AOS.init({ duration: 1000, once: true });
    }, []);

    const bgColor = theme === "dark" ? "bg-gray-900" : "bg-white";
    const textColor = theme === "dark" ? "text-white" : "text-gray-800";
    const cardBg = theme === "dark" ? "bg-gray-800" : "bg-red-50";
    const cardShadow = theme === "dark" ? "shadow-lg" : "shadow-md";

    return (
        <section className={`${bgColor} transition-colors duration-500`}>
            {/* Header */}
            <div
                data-aos="fade-down"
                className={`${cardBg} py-16 px-6 md:px-16 text-center rounded-b-3xl relative ${cardShadow}`}
            >
                <h1 className={`text-4xl md:text-5xl font-bold ${textColor}`}>
                    About Us
                </h1>
                <p className={`mt-2 text-lg md:text-xl ${textColor}`}>
                    Know about Blood Donation: what, how, and why.
                </p>
            </div>

            {/* Content */}
            <div className="container mx-auto px-6 md:px-16 py-16 flex flex-col lg:flex-row gap-12">
                {/* Left Side */}
                <div className="flex-1 space-y-6">
                    <p
                        data-aos="fade-right"
                        className={`text-gray-700 dark:text-gray-300 leading-relaxed ${textColor}`}
                    >
                        Blood Donation is an automated blood service that connects blood
                        searchers with voluntary blood donors instantly via SMS and
                        website. It is a free service for all, started in 2018.
                    </p>

                    <div
                        data-aos="fade-right"
                        data-aos-delay="100"
                        className={`p-6 rounded-2xl ${cardBg} ${cardShadow}`}
                    >
                        <h2 className={`text-2xl font-bold mb-3 ${textColor}`}>
                            Why Blood Donation?
                        </h2>
                        <p className={`text-gray-700 dark:text-gray-300 leading-relaxed ${textColor}`}>
                            Though Bangladesh has more than 160 million people, the number of safe blood bank is very few. Without divisional towns, there is hardly any blood bank. But a huge amount of blood is needed for treatment purposes. A good number of accidents take place every day where blood needs essentially. As a result, people fall in real trouble to manage blood. But there are many blood donors who are interested in donating blood but don’t know who needs blood. The communication gap is resulting in the loss of many lives.

                            Blood Donation comes into the scenario to reduce or minimize the communication gap and connects people in a moment using the amazing power of SMS and email. As Blood Donation services can also be availed by SMS, people from any class of the society can easily avail of Blood Donation services.
                        </p>
                    </div>
                </div>

                {/* Right Side */}
                <div className="flex-1 space-y-6">
                    <div
                        data-aos="fade-left"
                        className={`p-6 rounded-2xl ${cardBg} ${cardShadow} hover:scale-105 transition-transform`}
                    >
                        <h2 className={`text-2xl font-bold ${textColor}`}>Vision</h2>
                        <p className={`mt-2 ${textColor}`}>
                            Ensuring no more death just for the need of blood.
                        </p>
                    </div>

                    <div
                        data-aos="fade-left"
                        data-aos-delay="100"
                        className={`p-6 rounded-2xl ${cardBg} ${cardShadow} hover:scale-105 transition-transform`}
                    >
                        <h2 className={`text-2xl font-bold ${textColor}`}>Mission</h2>
                        <p className={`mt-2 ${textColor}`}>
                            Connecting blood searchers with voluntary donors instantly
                            through technology.
                        </p>
                    </div>

                    <div
                        data-aos="fade-left"
                        data-aos-delay="200"
                        className={`p-6 rounded-2xl ${cardBg} ${cardShadow} hover:scale-105 transition-transform`}
                    >
                        <h2 className={`text-2xl font-bold ${textColor}`}>Objectives</h2>
                        <ul className={`list-disc pl-6 mt-2 space-y-2 ${textColor}`}>
                            <li>Encouraging voluntary blood donation</li>
                            <li>Creating awareness about safe blood transfer</li>
                            <li>Ensure quick and easy access to blood requests via mobile, website, or social media</li>
                            <li>Strengthen the community of donors for emergency response</li>
                            <li>
                                Enabling people to place blood requests via SMS, website, or
                                Facebook
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>

    );
};

export default About;