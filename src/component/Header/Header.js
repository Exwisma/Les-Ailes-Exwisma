import { Component } from "react";
import LogoLesAiles from '../../photos/Les-Ailes-Logo.svg'
import LogoGeo from '../../photos/logo-локации.svg'
import './Header.css'

class Header extends Component {


        render() {
            return (
                <header>
                   <div className="container divHeader">
                    <div className="divLogoLesAiles">
                    <img src={LogoLesAiles} alt="Лейс Аийлас Логотип" />
                    <button>
                        <img src={LogoGeo} alt="" />
                        Укажите свой адрес
                    </button>
                   </div>
                   <nav>
                    <ul>
                        <li><a href="">О нас</a></li>
                        <li><a href="">Меню</a></li>
                        <li><a href="">Акции</a></li>
                        <li><a href="">Филиалы</a></li>
                        <li><a href="">Контакты</a></li>
                    </ul>
                   </nav>
                   </div>
                </header>
            )
        }
}

export default Header