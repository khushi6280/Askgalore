import React from 'react'
import Header from '../../componets/Header/Header';
import './Dashboard1.css'
import Sidebar from '../../componets/Sidebar/Sidebar';
import Small from '../../assets/Small_Chart.svg'
import Small1 from '../../assets/Small_New Clients.svg'
import Small2 from '../../assets/Small_Earnings.svg'
import Small3 from '../../assets/Small_Activity.svg'
import Large from '../../assets/Large_Chart Per Month.svg'
import Medium from '../../assets/Medium_User.svg'
import Medium1 from '../../assets/Medium_Chart.png'
import Medium2 from '../../assets/Medium_Transactions.png'
import Medium3 from '../../assets/Medium_Calender.svg'



function Dashboard1() {

  return (
    <>

      <div className="grid  min-h-screen" style={{ gridTemplateColumns: "20% 80%" }}>

        <div>
          <Sidebar />
        </div>

        <div className="primary-bg-color "><Header />
          {/* ✅ class fixed here too */}
          <div className="p-2 header2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">

            <div>
              <img src={Small} alt="" />
            </div>
            <div>
              <img src={Small1} alt="" />
            </div>
            <div>
              <img src={Small2} alt="" />
            </div>
            <div>
              <img src={Small3} alt="" />
            </div>
          </div>

          <div className=' box flex p-3 gap-3'>
            <div className='box1'>
              {/* <div className='flex items-center justify-between p-5 '>
                <div className=''>
                  <h1 className='text1'>Total Spent</h1>
                  <p className='text2'>$682.5</p>
                </div>
                <div >
                  <img src={Vector} alt="" className='text-[#4318FF] weight-[14px] height-[14px] top-[5] left-[5]' />
                </div>
              </div>
              <div className=''>
                <img src={High} alt="" className='high' />
                <img src={Charts} alt="" className='charts' />
                <img src={Months} alt="" className='months' />
              </div> */}
              <img src={Large} alt="" />
            </div>
            <div className=' box2'>
              <img src={Medium} alt="" />
              {/* <div>
              <img src={engif} alt="" className='engif' />
              <h1 className='Charles'>Charles Robbie</h1>
              <h1><img src={location} alt="" className='location' /></h1>
              </div>
              <div className=' boxes '>
                <div className='border  boxes1'>
                  <h1 className='pro1'>Projects</h1>
                  <h2 className='count1'>28</h2>
                </div>
                <div className='border boxes2'>
                  <h1 className='pro2'>Followers</h1>
                  <h2 className='count2'>643</h2>
                </div>
                <div className='border boxes3'>
                  <h1 className='pro3'>Following</h1>
                  <h2 className='count3'>73</h2>
                </div>
              </div> */}

            </div>
          </div>

          <div className='cole   '>
            <div className='cole1'>
              <img src={Medium1} alt="" />
              {/* <div className=' flex justify-between hi'>
                <div>
                  <h1>Spent this month</h1>
                  <p>$682.5</p>
                  <div>
                    <img src="" alt="" />
                    <h1>On track</h1>
                  </div>

                </div>
                <div>+2.45%</div>
              </div> */}
            </div>
            <div className='cole2'>
              <img src={Medium2} alt="" />
            </div>
            <div className='cole3'>
              <img src={Medium3} alt="calendar chart" />

            </div>
          </div>
          <div>

          </div>
          <div>
            <img src="" alt="" />
          </div>
        </div>
      </div>
    </>

  )
}

export default Dashboard1;