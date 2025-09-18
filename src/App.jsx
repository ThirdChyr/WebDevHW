import { BrowserRouter,Routes,Route,Link} from 'react-router-dom';
import './App.css';
import Bmi from './Bmi.jsx';
import Hello from './Hello.jsx';
import Hello2 from './Hello2.jsx';
import About from './About.jsx';
import List from './List.jsx';
function App() {
  return (
   <>
   <BrowserRouter>
   <div>
    <h1>Welcome to my website</h1>
    <ul>
    <li><Link to="/">Home</Link></li>
    <li><Link to="/hello">Hello</Link></li>
    <li><Link to="/hello2/thirdtz/rodriguez">Hello2</Link></li>
    <li><Link to="/bmi">BMI Calculator</Link></li>
    <li><Link to="/about">About</Link></li>
    </ul>
   </div>
   <Routes>
    <Route path="/" element={<List/>}/>
    <Route path="/hello/" element={<Hello/>}/>
    <Route path="/hello2/:n/:m" element={<Hello2/>}/>
    <Route path="/bmi" element={<Bmi/>}/>
    <Route path="/about" element={<About/>}/>
   </Routes>
   </BrowserRouter>
   </>
  );
}

export default App;