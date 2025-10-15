import { Component } from 'react';
import './SectionSeti.css'
import LogoKorzinaButton from '../../photos/ButtonKorzina.svg'
import data from './Section.Seti.json'

class SectionSeti extends Component {
    render() { 
        return (
    <div className='container'>
    <h1>Сеты</h1>
    <div className='divSetWrapper'>

                   {data.map(item => (
           <div className='box'>
                <img src={item.img} alt="" />
                <h2>{item.name}</h2>
                <p>{item.price}</p>
                <img className='imgKorzina' src={LogoKorzinaButton} alt="" />
            </div>
        ))} 
    </div>
    </div>
  );}
 
}

export default SectionSeti;
