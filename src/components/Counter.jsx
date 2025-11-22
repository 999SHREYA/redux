import { useDispatch, useSelector } from "react-redux";

import { increaseby1, decreaseby1, increasebyvalue } from "../app/counterSlice";
const Counter = () => {
  const count = useSelector((state) => state.counter);
  const dispatch = useDispatch();
  return (
    <div>
      <h1>counter = {count}</h1>

      <button onClick={()=> dispatch(increaseby1())}>increaseby1</button>

      <button onClick={()=> dispatch(decreaseby1())}>decreaseby1</button>
       <button onClick={()=> dispatch(increasebyvalue(100))}>increasebyvalue</button>
    </div>
  );
};

export default Counter;
