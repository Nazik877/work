import {Route, Routes} from 'react-router-dom';

import './App.css';
import Layout from './layoat/Layoat';
import MainPage from './pages/MainPage';
import About from './pages/About';
import Contact from './pages/Contact';



function App() {
  return (
    <div className="App">
      <Layout/>
  <Routes>

        <Route path='/mainpage' element={<MainPage/>}/>
           <Route path ='/about' element={<About/>}/>  
           <Route path = '/contact' element={<Contact/>}/>
  </Routes>

    </div>
   
  );
};

export default App;

