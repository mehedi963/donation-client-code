import Banner from '../../components/Home/Banner'
import Contact from '../../components/Home/Contact'
import HeroSection from '../../components/Home/HeroSection'
import Plants from '../../components/Home/Plants'
import DonationCarousel from '../../components/Leading/DonationCarousel'
import FradSection from '../../components/Leading/FradSection'
import InfoSection from '../../components/Leading/InfoSection'
import StatusSection from '../../components/Leading/StatusSection'



const Home = () => {
  return (
    <div>  
       <Banner></Banner>
       <InfoSection></InfoSection>
       <StatusSection></StatusSection>
     <section >
       <HeroSection></HeroSection>
     </section>
       <DonationCarousel></DonationCarousel>
       <FradSection></FradSection>
     <Contact></Contact>
      
    </div>
  )
}

export default Home
