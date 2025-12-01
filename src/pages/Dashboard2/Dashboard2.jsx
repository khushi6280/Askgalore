import React from 'react'
import Header from '../../componets/Header/Header';
import './Dashboard2.css'
import Sidebar from '../../componets/Sidebar/Sidebar';
import Small3 from '../../assets/Small_Activity.svg'
import Small from '../../assets/Small_Chart.svg'
import Small2 from '../../assets/Small_Earnings.svg'
import Large from '../../assets/Large_Balance.svg'
import Medium from '../../assets/Medium_Transfers.png'
import Transaction from '../../assets/Small_Transactions.svg'
import TryCTA from '../../assets/Large_TryCTA.svg'



const Dashboard2 = () => {
  return (
    <>
      <div className="grid min-h-screen" style={{ gridTemplateColumns: "20% 80%" }}>
        <div><Sidebar />
        </div>

        <div className="primary-bg-color"><Header />

          <div className="p-2 header2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">

            <div>
              <img src={Small3} alt="" />
            </div>
            <div>
              <img src={Small} alt="" />
            </div>
            <div>
              <img src={Small2} alt="" />
            </div>
              <div>
              <img src={Small3} alt="" />
            </div>

            </div>

            <div className='box flex '>
              <div>
                <img src={Large} alt="" />
              </div>
              <div>
               <img src={Medium} alt="" />
              </div>
            </div>

            <div className='cole flex'>
              <div>
                <img src={Transaction} alt="" />
              </div>
              <div>
                <img src={TryCTA} alt="" />
              </div>
            </div>

          </div>
      
        </div>

  
      
    </>
  )
}

export default Dashboard2;