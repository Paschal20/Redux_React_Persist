import React from "react";
import { Provider, useDispatch, useSelector } from "react-redux";
import {
  persistor,
  Store,
  type AppDispatch,
  type RootState,
} from "./State/Store";
import {
  decreement,
  increement,
  increaseByAmount,
} from "./State/Counter/CounterSlice";
import { PersistGate } from "redux-persist/integration/react";
import { ToggleBool } from "./State/Boolean/Boolean";
import { toGreen, toPurple, toRed } from "./State/Color/Color";
import { A_user, Admin, SuperAdmin } from "./State/Name/Name";

// Reusable Button
const ActionButton = ({
  children,
  onClick,
  color = "bg-blue-500",
}: {
  children: React.ReactNode;
  onClick: () => void;
  color?: string;
}) => (
  <button
    onClick={onClick}
    className={`${color} px-4 py-2 rounded-xl text-white shadow-md hover:scale-105 transition-transform`}
  >
    {children}
  </button>
);

function Counter() {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch<AppDispatch>();

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center gap-4 w-64">
      <h2 className="text-lg font-semibold text-gray-700">Counter</h2>
      <div className="text-4xl font-bold text-blue-600">{count}</div>
      <div className="flex gap-3">
        <ActionButton
          color="bg-green-500"
          onClick={() => dispatch(increement())}
        >
          +1
        </ActionButton>
        <ActionButton color="bg-red-500" onClick={() => dispatch(decreement())}>
          -1
        </ActionButton>
        <ActionButton
          color="bg-indigo-500"
          onClick={() => dispatch(increaseByAmount(4))}
        >
          +4
        </ActionButton>
      </div>
    </div>
  );
}

function Boolean() {
  const Bool = useSelector((state: RootState) => state.Boolean.value);
  const dispatch = useDispatch<AppDispatch>();

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center gap-4 w-64">
      <h2 className="text-lg font-semibold text-gray-700">Boolean Toggle</h2>
      <div
        className={`text-2xl font-bold ${
          Bool ? "text-green-600" : "text-red-600"
        }`}
      >
        {Bool ? "True" : "False"}
      </div>
      <ActionButton
        color="bg-purple-500"
        onClick={() => dispatch(ToggleBool())}
      >
        Toggle Value
      </ActionButton>
    </div>
  );
}

function Color() {
  const Colors = useSelector((state: RootState) => state.Color.value);
  const dispatch = useDispatch<AppDispatch>();

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center gap-4 w-75">
      <h2 className="text-lg font-semibold text-gray-700">Color Box</h2>
      <div
        className={`${Colors} p-10 rounded-xl w-full text-center text-white`}
      >
        Changing Colors
      </div>
      <div className="flex gap-3">
        <ActionButton color="bg-red-500" onClick={() => dispatch(toRed())}>
          Red
        </ActionButton>
        <ActionButton color="bg-green-500" onClick={() => dispatch(toGreen())}>
          Green
        </ActionButton>
        <ActionButton
          color="bg-purple-500"
          onClick={() => dispatch(toPurple())}
        >
          Purple
        </ActionButton>
      </div>
    </div>
  );
}

function Name() {
  const Name = useSelector((state: RootState) => state.NameSlice.value);
  const dispatch = useDispatch<AppDispatch>();

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center gap-4 w-85">
      <h2 className="text-lg font-semibold text-gray-700">User Role</h2>
      <div className="text-xl font-bold text-indigo-600">{Name}</div>
      <div className="flex gap-3">
        <ActionButton color="bg-blue-500" onClick={() => dispatch(A_user())}>
          User
        </ActionButton>
        <ActionButton color="bg-yellow-500" onClick={() => dispatch(Admin())}>
          Admin
        </ActionButton>
        <ActionButton
          color="bg-pink-500"
          onClick={() => dispatch(SuperAdmin())}
        >
          SuperAdmin
        </ActionButton>
      </div>
    </div>
  );
}

const App = () => {
  return (
    <Provider store={Store}>
      <PersistGate loading={<div>Loading......</div>} persistor={persistor}>
        <div className="min-h-screen bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 flex flex-wrap items-center justify-center gap-6 p-10">
          <Counter />
          <Boolean />
          <Color />
          <Name />
        </div>
      </PersistGate>
    </Provider>
  );
};

export default App;
