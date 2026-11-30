import Greeting from './components/Gretting/Greeting';
import ClickMe from './components/Buttons/ClickMe';
import Disable from './components/Buttons/Disable';
import Header from './components/header/Header';
import Paragraph from './components/text/paragraph';
import Gird from './components/Cird/Gird';
import './App.css';
function App() {
  return (
    <>
    <Header />
    <Greeting />
    {/*self closed */}
    <div className='flex flex-row justify-center gap-10'>
    <ClickMe />
    <Disable />
    </div>
    <Paragraph />
    <Gird />
    </>
  );
}

export default App
//components based architecture ==cba
