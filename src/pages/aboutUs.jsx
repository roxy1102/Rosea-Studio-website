import React from 'react';
import hero from '../assets/images/hero.png';
function AboutUs() {
    return (
    <section className="bg-gray-100 py-10 md:py-20 px-6 md:px-12 lg:px-32">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="flex flex-col gap-6 max-w-xl text-center md:text-left">
                <h1 className="text-4xl md:text-6xl font-bold text-black leading-tight">
                    About Us
                </h1>
                <p className="text-base md:text-lg text-gray-600">
                    We are a cosmetics store specializing in high-quality cosmetics products. Our mission is to offer personalized care for all skin types and to value the well-being of our customers.
                    Since 2020, we have been committed to providing the best possible experience for our customers. We offer a wide range of products, including makeup, skincare, and fragrance, to help you achieve your desired look.
                    We are proud to offer a wide range of products, including makeup, skincare, and fragrance, to help you achieve your desired look.
                    We are committed to providing the best possible experience for our customers. We offer a wide range of products, including makeup, skincare, and fragrance, to help you achieve your desired look.
                </p>
            </div>
            <img src={hero} alt="Hero" className="w-full h-auto object-contain drop-shadow-2xl" />
        </div>
    </section>
    );
}

export default AboutUs;