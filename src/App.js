import { HashRouter, Routes, Route } from 'react-router-dom';
import Register from './components/Register';
import { Login } from './components/Login'; // 👈 Correct path if the file is inside /components
import { AdminLogin } from './components/adminLogin';
import { TodoList } from './components/todoList';
import { UserTodoList } from './components/userTodoList';

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/adminLogin" element={<AdminLogin />} />
        <Route path="/todoList" element={<TodoList />} />
        <Route path="/userTodoList" element={<UserTodoList />} />
      </Routes>
    </HashRouter>
  );
}

export default App;