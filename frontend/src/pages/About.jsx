import React from "react";
import { assets } from "../assets/assets";
import NewsletterBox from "../components/NewsletterBox";
import Title from "../components/Title";

const About = () => {
  return (
    <div>
      <div className="text-2xl text-center pt-8 border-t">
        <Title text1={"ABOUT"} text2={"US"} />
      </div>

      <div className="my-10 flex flex-col md:flex-row gap-16">
        <img
          className="w-full md:max-w-[450px]"
          src={assets.about_img}
          alt=""
        />
        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-gray-600">
          <p>
            Welcome to WoodKing, your ultimate destination for premium 
            mountain construction and luxury architectural materials! We are dedicated 
            to providing our clients with a seamless building experience by offering a wide
            range of high-quality products, from structural steel and cement to imported 
            Deodar wood and premium modular kitchens. At WoodKing, we strive to deliver
            exceptional structural integrity, a vast selection of interior finishes, and superior service.
          </p>
          <p>
            Since our inception, we've worked tirelessly to curate a diverse
            selection of high-quality building materials that cater to every architectural
            preference. From foundational strength to aesthetic beauty, we offer an extensive 
            collection sourced from trusted global brands and local master craftsmen.
          </p>
          <b className="text-gray-800">Our Mission</b>
          <p>
            Our mission at WoodKing is to empower homeowners with choice,
            durability, and confidence. We're dedicated to providing a seamless
            construction experience that exceeds expectations, from planning and
            sourcing to the final structural handover and beyond.
          </p>
        </div>
      </div>

      <div className=" text-xl py-4">
        <Title text1={"WHY"} text2={"CHOOSE US"} />
      </div>

      <div className="flex flex-col md:flex-row text-sm mb-20">
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Quality Assurance:</b>
          <p className=" text-gray-600">
            We meticulously select and vet each product to ensure it meets our
            stringent quality standards.
          </p>
        </div>
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Convenience:</b>
          <p className=" text-gray-600">
            With our user-friendly interface and hassle-free ordering process,
            shopping has never been easier.
          </p>
        </div>
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Exceptional Customer Service:</b>
          <p className=" text-gray-600">
            Our team of dedicated professionals is here to assist you the way,
            ensuring your satisfaction is our top priority.
          </p>
        </div>
      </div>

      <NewsletterBox />
    </div>
  );
};

export default About;
