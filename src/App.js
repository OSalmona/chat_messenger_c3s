import './App.css';
import ChatApp from './components/ChatApp';
import Login from './components/Login';
import { useState } from 'react';

const App = ()=>{

  const [loggedUser, setLoggedUser] = useState(null);
  const [users, setUsers] = useState([]);

  const onLoginHandler = ({ loggedUser , updatedUsers }) =>{
    setLoggedUser(loggedUser);
    setUsers(updatedUsers);
    console.log(loggedUser);
  }
  
  return (
    <div className="container py-4">
      <h2 className="text-center mb-4">Chat Messenger C3S</h2>
      {loggedUser === null ? <Login onLogin={onLoginHandler}/> : <ChatApp loggedUser={loggedUser} users={users} />}
    </div>
  );
}
export default App;
