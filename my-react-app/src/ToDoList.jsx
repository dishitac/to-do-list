import React, { useState } from "react";

function ToDoList() {

    // two state variables. tasks: array of strings
    // newTask is wtv we're currently editing with the textbox

    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState("");

    // need a dunction to handle input change: bc textbook doesnt
    // show text in the box rn
    // NEED this since we have value={newTask} and setting value to a state variable
    // means its fully controlled by React and wont update till newTask is updated
    function handleInputChange(event) {
        setNewTask(event.target.value);
    }

    function addTask() {

        if (newTask.trim() !== "") {
            setTasks(t => [...t, newTask]); //spread current elements of tasks and add new task
        // usomg prev state of tasks represented as t
            setNewTask("");
        }
    }

    // index of item we need to delete
    function deleteTask(index) {
        // _ is the convention to say ignore this paramter (we're ignoring element)
        const updatedTasks = tasks.filter((_, i) => i !== index);
        setTasks(updatedTasks);

    }

    function moveTaskUp(index) {
        // if element is already top, dont need to move it further
        if (index > 0) {
            const updatedTasks = [...tasks]; // bc we cant mutate useState parameter
            [updatedTasks[index], updatedTasks[index - 1]] = 
            [updatedTasks[index - 1], updatedTasks[index]]; 
            setTasks(updatedTasks);
        }

    }

    function moveTaskDown(index) {
        // if element is already bottom, dont need to move it further
        if (index < tasks.length - 1) {
            const updatedTasks = [...tasks]; // bc we cant mutate useState parameter
            [updatedTasks[index], updatedTasks[index + 1]] = 
            [updatedTasks[index + 1], updatedTasks[index]]; 
            setTasks(updatedTasks);
        }

    }

    return(
    <div className="to-do-list">

        <h1>To Do List</h1>

        <div>
            <input
            type="text"
            placeholder="Enter a  task..."
            value={newTask}
            onChange={handleInputChange}/>

            <button className="add-button" 
            onClick={addTask}>
                Add
                </button>

            <ol>
                {tasks.map((task, index) =>
                    <li key={index}>
                        <span className="text">{task}</span>
                        <button className="delete-button"
                        onClick={() => deleteTask(index)}> 
                            Delete
                            </button>
                        
                        <button className="move-button"
                        onClick={() => moveTaskUp(index)}> 
                            ⬆
                            </button>
                        <button className="move-button"
                        onClick={() => moveTaskDown(index)}> 
                            ⬇
                            </button>
                    </li>
                )}
            </ol>

            
        </div>

    </div>);
}

// used arrow function in onClick of button since deletetask takes an index and calling it
// deleteTask(index) would immediately call the function and we don't want that 

export default ToDoList