// src/Counter.jsx
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, reset } from './features/counterSlice';

export default function Counter() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'sans-serif' }}>
      <h2>Redux Counter Assignment</h2>
      <h1 style={{ fontSize: '4rem', margin: '20px 0' }}>{count}</h1>
      
      <div>
        <button onClick={() => dispatch(increment())} style={{ padding: '10px 20px', fontSize: '1rem', marginRight: '10px' }}>
          Increment
        </button>
        <button onClick={() => dispatch(decrement())} style={{ padding: '10px 20px', fontSize: '1rem', marginRight: '10px' }}>
          Decrement
        </button>
        <button onClick={() => dispatch(reset())} style={{ padding: '10px 20px', fontSize: '1rem', backgroundColor: 'red', color: 'white', border: 'none', cursor: 'pointer' }}>
          Reset
        </button>
      </div>
    </div>
  );
}