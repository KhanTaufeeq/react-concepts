import React, { useState } from 'react';
import { Trash } from 'lucide-react';

function TodoApp() {
    const [todoList, setTodoList] = useState([]);
    const [task, setTask] = useState('');

    const addTask = (title) => {
        let newTask = {
            id: todoList.length === 0 ? 1 : todoList[todoList.length - 1].id + 1,
            title: title,
            completed: false,
        }
        setTodoList([...todoList, newTask]);
        setTask('');
    }

    const completeTask = (id) => {
        let updatedList = todoList.map((task) => task.id === id ? { ...task, completed: !task.completed } : task);
        setTodoList(updatedList);
    }
    const deleteTask = (id) => {
        let updatedList = todoList.filter((task) => task.id !== id);
        setTodoList(updatedList);
    }
  return (
      <>
          <div>
              <h1>Todo App</h1>
              <div>
                  <div className='todo-input-btn-div'>
                      <input type="text" name="todo-input" id="todo-input" onChange={(e) => setTask(e.target.value)} className='todo-input' placeholder='please enter a task' value={task}/>
                      <button type="button" onClick={() => addTask(task)} className='todo-add-btn'>Add Task</button>
                  </div>
                  <div className='tasks-container'>
                      { todoList.length !== 0 ?
                          (todoList.map((task, id) => {
                              return (
                                  <div key={id} className='todo-task-div'>
                                      <h3 style={{ textDecorationLine: task.completed && "line-through" }}>{task.title}</h3>
                                      <div className='todo-trash-div'>
                                          <button title={task.completed ? "mark as 'not completed'" : "mark as 'completed'"} type="button" onClick={() => completeTask(task.id)}>{task.completed ? "completed" : "not completed"}</button>
                                          <span title='delete task' onClick={() => deleteTask(task.id)}>
                                              <Trash className='todo-trash'/>
                                          </span>
                                      </div>
                                  </div>
                              )
                          })) : (
                              <h2>Please add a task!</h2>
                          )
                      }
                  </div>
              </div>
          </div>
      </>
  )
}

export default TodoApp;
