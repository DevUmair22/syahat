import React from 'react'

const TourItenary = () => {
    const pickups = [
        'Karachi',
        'Lahore',
        'Islamabad',
        'Multan',
        'Faisalabad'
    ];
    const dropPoints = [
        'Karachi',
        'Lahore',
        'Islamabad',
        'Multan',
        'Faisalabad'
    ];
    const Points = ({array}) => {
        return (
            <div className='flex flex-wrap w-full py-4 pl-4'>
                <div className="flex flex-col items-center pt-3  ">
                    {array.map(( index) => (
                        <React.Fragment key={index}>
                            <div className="relative flex items-center text-green-500">
                                <div className="border-2 border-gray-300 rounded-full flex items-center justify-center w-3 h-3 hover:bg-gray-400"></div>
                             
                            </div>
                            {index !== array.length-1  && (
                                <div className="border-r-2 h-10 sm:h-[30px] bg-gray-300 border-dotted hidden lg:block"></div>
                            )}
                        </React.Fragment>
                    ))}
                </div>
                <div className="flex flex-col gap-2  mx-auto w-11/12 pl-1">
                {array.map((step, index) => (
                    <div key={index} >
                         <div className='border w-full rounded-full py-2 px-4 text-xs text-gray-500'>
                                    {step}
                                </div>
                    </div>
                ))}
            </div>
            </div>
        );
    }
    
    

  return (
    <div className='w-full h-full flex flex-wrap mt-6 p-6 gap-4'>
        <div className='border rounded-lg min-h-[981px] divide-y w-4/12 p-3'>
<div>
    <h1 className='text-sm px-3 font-normal text-[#444444]'>Pick Up Points(s)</h1>
    <Points array={pickups}/>
</div>
<div className='divide-y divide-dotted'>
<h1 className='text-sm font-normal text-[#444444] p-3 '>Destination(s)</h1>

<div className='p-3'>
<h1 className='text-sm font-normal text-[#444444] pb-4 '>Delays and Hazards</h1>
    <p className='text-xs text-gray-500  whitespaces-nowrap'>There are currently no Hazards in your Area.<br/>Road Blockages,Traffic Incidents, Flood Details will show up here.</p>
</div>
</div>
<div>
<h1 className='text-sm font-normal text-[#444444] p-3'>Drop Points(s)</h1>
<Points array={dropPoints}/>
</div>
        </div>
  <div className='w-7/12 border rounded-lg'>
            map
        </div>
        </div>
  )
}

export default TourItenary