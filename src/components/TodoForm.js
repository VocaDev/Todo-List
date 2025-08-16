import React, {useState} from 'react'

const TodoForm = ({addTodo}) => {
    const [value, setValue] = useState("")

    const handleSumbit = e => {
        e.preventDefault();
        addTodo(value)

        setValue("")
    }

  return (
    <div>
       <form className="TodoForm" onSubmit={handleSumbit} >
      <input type="text" className='todo-input' 
      value={value}
      placeholder='Qfare do te besh?' 
      onChange={(e) => setValue(e.target.value)} />
      <button type="submit" className='todo-btn'>Shto nje pune</button>
    </form>
    </div>
  )
}

export default TodoForm
