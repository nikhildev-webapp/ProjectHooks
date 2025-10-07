import React, { useReducer, useState } from 'react'
const styles = {
    border: '1px solid gray',
    padding: 10,
    margin: 10,
}
const initialState = [];

function reducer(state,action) {
    switch (action.type) {
        case 'ADD_TODO':
            return [...state, { id: Date.now(), text: action.payload }];
        case 'REMOVE_TODO':
            return state.filter((todo) = todo.id !== action.payload);
        default:
            return state
    }
        
}

const TodoList = () => {
    const [todos, dispatch] = useReducer(reducer, initialState);
    const [text, setText] = useState('');

    const addTodo = () => {
        if (text.trim()) {
            dispatch({ type: "ADD_TODO", payload: text });
            setText('');
        }
    }
    return (
      <>
          <div style={styles}>
                <h2>TodoList (useReducer)Hook</h2>
                <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder='Enter Todo' />
                <button onClick={addTodo}>Add</button>

                <ul>
                    {todos.map((todo) => (
                        <li style={{listStyle:'none',listStyleType:'number'}} key={todo.id}>{todo.text}{''} <button onClick={() => dispatch({ type: 'REMOVE_TODO', payload:todo.id})}>remove</button></li>
                    ))}
               </ul>
          </div>
      </>
  )
}

export default TodoList