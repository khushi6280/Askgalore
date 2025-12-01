import React from 'react'
import Header from '../../componets/Header/Header';
import './Dashboard3.css'
import Sidebar from '../../componets/Sidebar/Sidebar';
import Chart from '../../assets/Small_Chart.svg'
import Earnings from '../../assets/Small_Earnings.svg'
import Clients from '../../assets/Small_New Clients.svg'
import Activity from '../../assets/Small_Activity.svg'
import Content from '../../assets/Large_CTA Content.svg'
import Safety from '../../assets/Medium_Safety.png'
import Transactions from '../../assets/Small_Transactions.svg'
import Earning from '../../assets/Medium_Earning.png'
import Transfers from '../../assets/Medium_Transfers.png'
import Medium from '../../assets/Medium_User.svg'

const Dashboard3 = () => {
  return (
    <>
      <div className="grid  min-h-screen" style={{ gridTemplateColumns: "20% 80%" }}>
        <div><Sidebar />
        </div>
        <div className="primary-bg-color "><Header />

          <div className="p-2 header2  grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
            <div>
              <img src={Chart} alt="" />
            </div>
            <div>
              <img src={Earnings} alt="" />
            </div>
            <div>
              <img src={Clients} alt="" />
            </div>
            <div>
              <img src={Activity} alt="" />
            </div>
          </div>

          <div className='box flex'>
            <div>
              <img src={Content} alt="" />
            </div>
            <div>
              <img src={Safety} alt="" />
            </div>
          </div>

          <div className='cole flex'>
            <div>
            <img src={Earning} alt="" />
            </div>
            <div>
              <img src={Transfers} alt="" />
            </div>
            <div>
              <img src={Medium} alt="" />
            </div>
          </div>


        </div>
      </div>
    </>
  )
}

export default Dashboard3;