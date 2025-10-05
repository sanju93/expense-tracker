import { createContext, useReducer } from "react";

const DUMMY_EXPENSES = [
  {
    id: "e1",
    description: "a brand new mobile",
    amount: 67.89,
    date: new Date("2025-12-03"),
  },
  {
    id: "e2",
    description: "a brand new T-shirt",
    amount: 87.89,
    date: new Date("2025-10-05"),
  },
  {
    id: "e3",
    description: "a brand new shoes",
    amount: 34.89,
    date: new Date("2025-06-12"),
  },
  {
    id: "e4",
    description: "a brand new Book",
    amount: 94.89,
    date: new Date("2025-02-15"),
  },
  {
    id: "e5",
    description: "a brand new Shirt",
    amount: 400.89,
    date: new Date("2024-07-03"),
  },
  {
    id: "e6",
    description: "a brand new Shirt",
    amount: 400.89,
    date: new Date("2024-07-03"),
  },
  {
    id: "e7",
    description: "a brand new Shirt",
    amount: 400.89,
    date: new Date("2024-07-03"),
  },
  {
    id: "e8",
    description: "a brand new Shirt",
    amount: 400.89,
    date: new Date("2024-07-03"),
  },
];
export const ExpensesContext = createContext({
  expenses: [],
  addExpenses: ({ description, amount, date }) => {},
  deleteExpenses: (id) => {},
  updateExpenses: (id, expenseData) => {},
});

function expensesReducer(state, action) {
  switch (action.type) {
    case "ADD":
      const id = new Date().toString() + Math.random().toString();
      return [{ ...action.payload, id }, ...state];
    case "UPDATE":
      const updateTableIndex = state.findIndex(
        (expense) => expense.id === action.payload.id
      );
      const updateExpense = state[updateTableIndex];
      const updatedExpense = {
        ...updateExpense,
        ...action.payload.expenseData,
      };
      const updatedExpenses = [...state];
      updatedExpenses[updateTableIndex] = updatedExpense;
      return updatedExpenses;
    case "DELETE":
      return state.filter((expense) => expense.id !== action.payload.id);
    default:
      return state;
  }
}

function ExpenseContextProvider({ children }) {
  const [expenses, dispatch] = useReducer(expensesReducer, DUMMY_EXPENSES);
  function addExpenses(expenseData) {
    dispatch({ type: "ADD", payload: expenseData });
  }

  function deleteExpenses(id) {
    dispatch({ type: "DELETE", payload: { id } });
  }

  function updateExpenses(id, expenseData) {
    dispatch({ type: "UPDATE", payload: { id, expenseData } });
  }

  return (
    <ExpensesContext.Provider
      value={{
        expenses,
        addExpenses,
        updateExpenses,
        deleteExpenses,
      }}
    >
      {children}
    </ExpensesContext.Provider>
  );
}

export default ExpenseContextProvider;
