import { useState } from 'react';

export function TodoList() {
  const [inputTask, setInputTask] = useState('');
  const [tasks, setTasks] = useState([]);

  const handleADD = () => {
    if (inputTask.trim() === '') {
      alert('Please enter a valid task');
    } else {
      setTasks([...tasks, inputTask]);
      setInputTask('');
    }
  };

  const deleteTask = (indexToDelete) => {
    const updatedTasks = tasks.filter((_, index) => index !== indexToDelete);
    setTasks(updatedTasks);
  };

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
        }

        html, body {
          height: 100%;
          margin: 0;
          padding: 0;
        }

        body {
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(to right, #ece9e6, #ffffff);
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .todo-container {
          width: 100%;
          max-width: 500px;
          padding: 30px;
          background: white;
          border-radius: 16px;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
        }

        .todo-container h1 {
          text-align: center;
          color: #2f3e46;
          margin-bottom: 20px;
          font-size: 32px;
        }

        .input-area {
          display: flex;
          gap: 10px;
          margin-bottom: 20px;
        }

        .todo-input {
          flex: 1;
          padding: 12px 14px;
          border-radius: 8px;
          border: 1px solid #ccc;
          font-size: 16px;
          transition: border-color 0.3s;
        }

        .todo-input:focus {
          border-color: #00b894;
          outline: none;
        }

        .add-btn {
          padding: 12px 18px;
          background-color: #00b894;
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 16px;
          font-weight: bold;
          cursor: pointer;
          transition: background-color 0.3s;
        }

        .add-btn:hover {
          background-color: #019875;
        }

        .task {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background-color: #f1f2f6;
          padding: 12px 16px;
          border-radius: 10px;
          margin-bottom: 12px;
          transition: transform 0.2s ease-in-out;
        }

        .task:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
        }

        .task span {
          font-size: 16px;
          color: #2d3436;
        }

        .delete-btn {
          background-color: #d63031;
          color: white;
          border: none;
          padding: 8px 14px;
          border-radius: 6px;
          cursor: pointer;
          font-weight: bold;
          transition: background-color 0.3s;
        }

        .delete-btn:hover {
          background-color: #c0392b;
        }
      `}</style>

      <div className="todo-container">
        <h1>📝 Todo List</h1>
        <div className="input-area">
          <input
            type="text"
            placeholder="Add Task..."
            className="todo-input"
            value={inputTask}
            onChange={(e) => setInputTask(e.target.value)}
          />
          <button className="add-btn" onClick={handleADD}>ADD</button>
        </div>

        {tasks.map((task, index) => (
          <div className="task" key={index}>
            <span>{task}</span>
            <button className="delete-btn" onClick={() => deleteTask(index)}>Delete</button>
          </div>
        ))}
      </div>
    </>
  );
}
