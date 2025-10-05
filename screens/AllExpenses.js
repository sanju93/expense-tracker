import { Text } from "react-native";
import ExpensesOutput from "../components/expenses-output/ExpensesOutput";
import { useContext } from "react";
import { ExpensesContext } from "../store/expenses-context";

function AllExpenses() {
  const { expenses } = useContext(ExpensesContext);
  return <ExpensesOutput expenses={expenses} periodName={"Total"} />;
}

export default AllExpenses;
