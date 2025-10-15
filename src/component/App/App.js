import './App.css';
import Header from '../Header/Header';
import SectionPhoto from '../SectionPhoto/SectionPhoto';
import SectionSeti from '../SectionSeti/SectionSeti';
import Footer from '../Footer/Footer';

function App() {
  return (
    <div className="App">
      <Header/>
      <SectionPhoto />
      <SectionSeti/>
      <Footer/>
    </div>
  );
}

export default App;
