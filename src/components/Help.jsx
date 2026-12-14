import React from 'react'
import socialicon from "../assets/social_icon.svg"
import marketingicon from "../assets/marketing_icon.svg"
import contenticon from "../assets/content_icon.svg"
import adsicon from "../assets/ads_icon.svg"

const services = [
    {
        icon: <img src={socialicon} alt="" />,
        title: "Advertising",
        description: "We turn bold ideas into powerful digital solutions that connect and engage",

    },

     {
        icon: <img src={adsicon} alt="" />,
        title: "Content Marketing",
        description: "We turn bold ideas into powerful digital solutions that connect and engage",

    },

     {
        icon: <img src={marketingicon} alt="" />,
        title: "Content Writing",
        description: "We turn bold ideas into powerful digital solutions that connect and engage",

    },

     {
        icon: <img src={contenticon} alt="" />,
        title: "Social Media",
        description: "We turn bold ideas into powerful digital solutions that connect and engage",

    }
]

const Help = () => {
  return (
    <div>
        <div className='mt-40 flex flex-col w-full'>
            <p className='text-4xl mx-auto'>How can we help?</p>
            <p className='w-[30%] mx-auto text-sm font-light mt-2 text-center'>From strategy to execution, we craft digital solutions that move your business forward</p>

        </div>

        <div className='grid grid-cols-2 gap-2 w-[80%] mx-auto mt-10'>

    {services.map((item, index) => (
        <div key={index} className='border border-gray-200 rounded-xl p-6 hover:cursor-pointer hover:border-purple-400'>

            <div className='flex items-start gap-4'>

                <div>
                    {item.icon}
                </div>

                <div className='flex flex-col'>
                    <p className='font-semibold'>{item.title}</p>
                    <p className='text-sm font-light mt-2'>
                        {item.description}
                    </p>
                </div>

            </div>

        </div>
    ))}

</div>
    </div>
  )
}

export default Help