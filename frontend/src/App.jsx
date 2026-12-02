import Greeting from './components/Gretting/Greeting';
import ClickMe from './components/Buttons/ClickMe';
import Disable from './components/Buttons/Disable';
import Header from './components/header/Header';
import Paragraph from './components/text/paragraph';
import Grid from './components/Gird/Gird';
import Footer from './components/footer/Footer';
import Imagess from './components/Imagess/Imagess';
import Information from './components/text/Information';
import './App.css';

function App(){
const name = "Alice";
  return (
    <>
    <Header />
    <Greeting  name={name}/>
    <Information name="John" age={30} />
    {/*self closed */}
    <div className='flex flex-row justify-center gap-10'>
    <ClickMe />
    <Disable />
    </div>
    <Paragraph />
    <Imagess />
    <Grid />
    <Footer/>
    </>
  );
}

export default App
//components based architecture ==cba
