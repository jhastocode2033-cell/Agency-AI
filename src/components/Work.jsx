import React from 'react'
import image1 from  "../assets/work_dashboard_management.png"
import image2 from  "../assets/work_fitness_app.png"
import image3 from  "../assets/work_mobile_app.png"


const Work = () => {

    const content = [

        {
            icon: <img src={image3} alt="" />,
            title: "Mobile App Marketing",
            description: " We turn bold ideas into powerful digital solutions that connect"
        },

        {
            icon: <img src={image2} alt="" />,
            title: "Dashboard Management",
            description: " We turn bold ideas into powerful digital solutions that connect"
        },

        {
            icon: <img src={image1} alt="" />,
            title: "Fitness App Promotion",
            description: " We turn bold ideas into powerful digital solutions that connect"
        },

    ]
  return (
        <div>
        <div className='mt-40 flex flex-col w-full'>
            <p className='text-4xl mx-auto'>Our Latest Work</p>
            <p className='w-[30%] mx-auto text-sm font-light mt-2 text-center'>Browse our portfolio of innovative digital projects that showcase creativity, performance and results</p>

        </div>

        <div className='grid grid-cols-3 gap-6 w-[85%] mx-auto mt-12'>

    {content.map((item, index) => (
        <div key={index} className='flex flex-col'>

            <div className='w-full'>
                {item.icon}
            </div>

            <div className='mt-4'>
                <p className='font-semibold text-lg'>{item.title}</p>
                <p className='text-sm font-light mt-2'>
                    {item.description}
                </p>
            </div>

        </div>
    ))}

</div>
        </div>
  )
}

export default Work
