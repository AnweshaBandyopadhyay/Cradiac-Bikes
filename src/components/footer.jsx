import React from 'react'
import logoWhite from '../assets/logo white.svg'
import twitter from '../assets/twitter.svg'
import linkedin from '../assets/linkedin.svg'
import facebook from '../assets/facebook.svg'
import {Link} from 'react-router-dom'

const Footer = () => {
  return (
    <footer class="footer">
        <div class="logo-social">
            <div class="logo">
                <img src={ logoWhite } alt="CRADIAC"/>
            </div>
            <div class="social-icons">
                <Link to="/"><img src={ twitter } alt="Twitter"/></Link>
                <Link to="/"><img src={ linkedin } alt="LinkedIn"/></Link>
                <Link to="/"><img src={ facebook } alt="Facebook"/></Link>
            </div>
        </div>
        <div class="footer-menu">
            <div>
                <h4>Bike Groups</h4>
                <ul>
                    <li><Link to="/">Men’s Bikes</Link></li>
                    <li><Link to="/">Women’s Bikes</Link></li>
                    <li><Link to="/">Boy’s Bikes</Link></li>
                    <li><Link to="/">Girl’s Bikes</Link></li>
                </ul>
            </div>
            <div>
                <h4>Bikes</h4>
                <ul>
                    <li><Link to="/">MTB</Link></li>
                    <li><Link to="/">City Bikes</Link></li>
                    <li><Link to="/">Hybrid</Link></li>
                    <li><Link to="/">Kids</Link></li>
                    <li><Link to="/">E-Bikes</Link></li>
                </ul>
            </div>
            <div>
                <h4>More</h4>
                <ul>
                    <li><Link to="/">Accessories</Link></li>
                    <li><Link to="/">Apparels</Link></li>
                    <li><Link to="/">Blogs</Link></li>
                </ul>
            </div>
        </div>
        <div class="copyright">
            &copy; 2021 CradiacBikes
        </div>
    </footer>
  )
}

export default Footer