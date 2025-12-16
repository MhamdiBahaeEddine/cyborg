import './Home.css'
import {Hero, MostPopular, GamingLibrary} from '../../components/index.js';

const Home = () => {
  return (
    <>
        <h1>HOME PAGE</h1>
        <Hero/>
        <MostPopular/>
        <GamingLibrary/>
    </>
  )
}

export default Home