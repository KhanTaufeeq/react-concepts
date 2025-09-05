import './App.css';
import { ProfilePage } from './profile';
import { Routes, Route } from 'react-router';
import Home from './home';
import Counter from './counter';
import Sidebar from './navigation';
import EventHandling from './eventHandling';
import ConditionalRendering from './conditionalRendering';
import TodoApp from './todoList';

function App() {

  return (
    <>
      <div style={{ "display": "flex" }}>
        <Sidebar />
        <div style={{ marginLeft: "220px", padding: "20px", width: "100%" }}>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='props/' element={<ProfilePage />} />
            <Route path='/state' element={<Counter />} />
            <Route path='/event-handling' element={<EventHandling />} />
            <Route path='/conditional-rendering' element={<ConditionalRendering />} />
            <Route path="/todo" element={<TodoApp/>}/>
          </Routes>
        </div>
      </div>
    </>
  )
}

export default App;
