import React, { useState,useRef,useEffect } from 'react'
import '../styles/todo.css'
import { FiEdit } from "react-icons/fi";
import { IoMdDoneAll } from "react-icons/io";
import { MdDelete } from "react-icons/md";
import { useNavigate } from 'react-router-dom';


function TodoForm() {
    const navigate=useNavigate();

    const [input,setInput]=useState('')
    const [data,setData] = useState([])
    const [editId,setEditId] = useState(0)//to store id which we want to edit
    
    const handleSubmit=(e)=>{
        e.preventDefault();
    }

    const addTodo = () =>{
        if (input === "") return;
        setData([...data,{list:input,id:Date.now(),status : false}])//object
        console.log(data)
        setInput("")

        if(editId){
            const editTodo = data.find((todo) => todo.id === editId)//we find selected id with id matches in data array. editTodo id a object
            const updateTodo = data.map((to) => to.id === editTodo.id //accesd data and checks the id wiht editTodo object id
            ? (to = {id : to.id , list : input })//make the id is same as to the id that we changing and list can be updated with edited todo
            : (to = {id : to.id , list : to.list} ))
            setData(updateTodo)
            setEditId(0)//to change edit button to add button
            setInput('')
        }
    }

    const inputRef = useRef('null')
    
    useEffect(()=>(
        inputRef.current.focus()
    ))
    
    const onDelete = (id) =>{
        const updatedTodos = data.filter((todo) => todo.id !== id)//filter data except deleted one     
        setData(updatedTodos)
    }

    const onComplete = (id) =>{
        let complete = data.map((to)=>{//check the clicked id is matches to id of the todo array(data)
            if(to.id === id){//array.id to selected id
                return ({...to,status:!to.status})//to get data spread operator is used and make status of data into true
        }
        return to//list array return
    })
        setData(complete) //update array
    }

    const onEdit = (id) => {
        const editTodo = data.find((to)=>to.id === id)
        setInput(editTodo.list)
        setEditId(editTodo.id)
    }
     const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    alert("Logged Out Successfully");
    navigate("/");
  };
  return (
    <div className='container'>
        <h2> ToDo App</h2>
        <form className='form-group' onSubmit={handleSubmit}>
            <input type="text" ref={inputRef} placeholder='Enter your todo list' className='form-control' value={input} onChange={(e)=>setInput(e.target.value)}/>
             <button onClick={addTodo}>{editId ? 'EDIT' : 'ADD'}</button>{/*editId is changed when edit button clicked */}
        </form>
        <div>
            <ul>
                {data.map((todo,id)=>(
                    <li key={id} className='list-items'>
                        <div className='list-item-list' id={todo.status ? 'list-item' : ''}>{todo.list}</div>
                    <span>
                        <IoMdDoneAll className='list-item-icons' id="complete" title="Complete" onClick={()=>onComplete(todo.id)}/>
                        <FiEdit className='list-item-icons' id="edit" title="Edit" onClick={()=>onEdit(todo.id)}/>
                        <MdDelete className='list-item-icons' id="delete" title='Delete' onClick={()=>onDelete(todo.id)}/>
                    </span></li>
                ))}
                </ul>          
        </div>
        <button className="btn-logout" onClick={handleLogout}>Logout</button>
    </div>
  )
}

export default TodoForm