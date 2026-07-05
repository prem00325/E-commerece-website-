import React from "react";
import SectionTitle from "../components/SectionTitle";
import { assets } from "../assets/frontend_assets/assets";
import NewsletterBox from "../components/NewsletterBox";

const Contact = () => {
  return (
    <main className=''>
      <div className='text-2xl text-center pt-10 border-t'>
        <SectionTitle title={"CONATCT"} subtitle={"US"} />
      </div>
      <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28'>
        <img
          className='w-full md:max-w-[480px]'
          src={assets.contact_img}
          alt='contact image'
        />

        <div className='flex flex-col justify-between items-start gap-6'>
          <p className='font-semibold text-xl text-gray-600'>Contact Details</p>
          <p className='text-gray-500'>
            Usict <br /> Btech, cse
          </p>
          <p className='text-gray-600'>
            Tel:8287637117 <br /> Email: fardeenalam0768@gmail.com
          </p>
          
          <button className='border border-black px-8 py-4 text-sm hover:bg-black hover:text-white transition-all duration-300 '>
            E-mail
          </button>
          <p></p>
        </div>
      </div>
      <NewsletterBox />
    </main>
  );
};

export default Contact;
