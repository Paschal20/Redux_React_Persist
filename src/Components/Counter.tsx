import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { type RootState } from "../State/Store";
import { decreement, increement } from "../State/Counter/CounterSlice";
const Counter = () => {
  const count = useSelector((State: RootState) => State.Counter.value);
  const dispatch = useDispatch();
  return (
    <div>
      <h2>{count}</h2>
      <button onClick={() => dispatch(increement())}>INCREEMENT</button>
      <button onClick={() => dispatch(decreement())}>DECREEMENT</button>
    </div>
  );
};

export default Counter;
