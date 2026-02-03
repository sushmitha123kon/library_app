import './App.css';
import Selection from './Selection';
import Books from './Books';
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom';
import Description from './Description';
import Search from './Search';
const App=()=> {
  return (
    <>
    <Search/>
    <Router>
      <Routes>
     <Route path="/" element={ <Selection/>}/>
     <Route path="/books" element={ <Books/>}/>
     <Route path="/books/:id" element={ <Description/>}/>
      </Routes>
    </Router>
    
    </>
  );
}

export default App;
