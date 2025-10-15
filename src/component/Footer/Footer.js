import Logo from '../../photos/Les-Ailes-Logo.svg'
import './Footer.css'

function Footer() {
    return(
        <div className='container footerDiv'>
            <img className='FooterPhoto' src={Logo} alt="" />
        </div>
    )
}

export default Footer;