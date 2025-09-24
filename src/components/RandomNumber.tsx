import { useAppDispatch, useAppSelector } from "../hooks/ReduxHooks";
import { addRandomNumber, clearNumbers } from "../slices/randomSlice";

const RandomNumber = () => {
  const numbers = useAppSelector((state) => state.random.numbers);
  const dispatch = useAppDispatch();

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2>List number: [{numbers.join(", ")}]</h2>
      <button onClick={() => dispatch(addRandomNumber())}>Random number</button>
      <button onClick={() => dispatch(clearNumbers())} style={{ marginLeft: "10px" }}>
        Clear list
      </button>
    </div>
  );
};

export default RandomNumber;
