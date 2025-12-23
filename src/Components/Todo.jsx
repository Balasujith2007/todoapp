import React, { useEffect, useState } from "react";
import axios from "axios";

const Todo = () => {
  const[todo,settodo]=useState([])
  const fetchTodo=async()=>{
    const res=await axios.get("http://localhost:2900/todo")
    settodo(res.data)
  }
  useEffect(()=>{
    fetchTodo();
  },[])
  const[title,sett]=useState("")
  const[description,setd]=useState("")

  const handlsub=async(e)=>{
    e.preventDefault();
    const data={
      title,
      description
    };
    const res=await axios.post("http://localhost:2900/todo",data)
    fetchTodo();
    sett('')
    setd('')
  };
  const handlDelete=async(id)=>{
    console.log(id)
      let res=await axios.delete(`http://localhost:2900/todo/${id}`);
      fetchTodo();
    }
    const handleup=async(t)=>{
      console.log('jhgfdfghj');
      
      const data={completed:!t.completed}
      console.log(data)
      const res=await axios.put(`http://localhost:2900/todo/${t._id}`,data)
      fetchTodo();
    }
  return (
    <>
      <section>
        <div className="todo">
          <div className="part1">
            <form onSubmit={handlsub}> 
              <h1>Create Todo</h1>
              <input id="p1" type="text" placeholder="Title"onChange={(e)=>sett(e.target.value)} value={title} />
              <textarea id="p2" name="" placeholder="Description"onChange={(e)=>setd(e.target.value)} value={(description)}></textarea>
              <button>Add</button>
            </form>
          </div>

          <div className="part2">
            <div className="todo-container">

              {
                todo.map((t,i)=>(
 <div className={`item ${t.completed?"finished":''}`} key={i}>
                {t.completed ?(
                  <>
                  <h2><strike> {t.title}</strike></h2>
                  <p><strike> {t.description}</strike></p>
                  </>

                ):(
              
               <>
                <h2>{t.title}</h2>
                <p>{t.description}</p>
                </>
                )}
                <div className="button">
                     <button id="tick" onClick={()=>handleup(t)}>< i className={`fa-solid ${t.completed ?'fa-xmark':'fa-check'}`}></i></button>
                    <button id="del" onClick={()=>handlDelete(t._id)} ><i className="fa-solid fa-trash"></i></button>    
                </div>
              </div>
                ))
            
              }
            </div>
          </div>
        </div>    
      </section>
    </>
  );
};

export default Todo;
