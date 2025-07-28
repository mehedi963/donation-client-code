import { BsFingerprint } from 'react-icons/bs'
import MenuItem from './MenuItem'

const DonorMenu = () => {
 

  return (
    <>
      <MenuItem icon={BsFingerprint} label='StatisticsRoutes' address='/dashboard' />
      <MenuItem icon={BsFingerprint} label='My Donation Requests' address='my-donation-requests' />
      <MenuItem icon={BsFingerprint} label='Create Donation Requests' address='create-donation-requests' />
     
    </>
  )
}

export default DonorMenu
