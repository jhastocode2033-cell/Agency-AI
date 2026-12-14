import React from 'react'
import group from "../assets/group_profile.png"
import bluebg from "../assets/bgImage1.png"
import hero from "../assets/hero_img.png"
import coinbase from "../assets/coinbase_logo.png"
import google from "../assets/google_logo.svg"
import rakuten from "../assets/rakuten_logo.png"
import microsoft from "../assets/microsoft_logo.png"
import airbnb from "../assets/airbnb_logo.svg"
import zoom from "../assets/zoom_logo.png"

const Hero = () => {
  return (
    <div className='relative flex flex-col w-full mt-15 items-center text-center'>

        <div className='flex items-center gap-2 border border-gray-300 rounded-3xl w-[300px] px-2 py-1 relative z-10'>
            <img src={group} alt="" width={90} height={40} />
            <p>Trusted by 10k+ people</p>
        </div>

        <div className='w-full relative z-10'>
            <p className='text-5xl lg:text-8xl font-bold w-[80%] mx-auto text-center'>
                Turning imagination into
                <span className='bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent'> digital</span> impact.
            </p>
        </div>

        <div className='mt-5 relative z-10 w-full'>
            <p className='text-sm w-[31%] mx-auto'>
                Creating meaningful connections and turning big ideas into interactive digital experiences.
            </p>
        </div>

       
        <div className='hidden lg:flex absolute top-35 left-60 z-0 w-full justify-center pointer-events-none'>
            <img src={bluebg} alt="" className='w-full max-w-4xl' />
        </div>

        <div className='relative z-10 w-full mt-10'>
            <img src={hero} alt="" className='w-[70%] mx-auto' />
        </div>

        <div className='mt-25 '>
            <div>
                <p>Trusted by Leading Companies</p>
            </div>

            <div className='mt-10 flex items-center gap-8'>
                <img src={coinbase} alt="" className='w-200px h-6'/>
                <img src={google} alt="" className='w-200px h-6'/>
                <img src={rakuten} alt="" className='w-200px h-6'/>
                <img src={microsoft} alt="" className='w-200px h-6'/>
                <img src={airbnb} alt="" className='w-200px h-6'/>
                <img src={zoom} alt="" className='w-200px h-6'/>

            </div>
        </div>




    </div>
);
}

export default Hero
