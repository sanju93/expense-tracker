import { Text } from "react-native";
import ExpensesOutput from "../components/expenses-output/ExpensesOutput";
import { ExpensesContext } from "../store/expenses-context";
import { useContext } from "react";
import { getDateMinusDays } from "../utils/date";

function RecentExpenses() {
  const { expenses } = useContext(ExpensesContext);
  const recentExpenses = expenses.filter((expense) => {
    const today = new Date();
    const today7days = getDateMinusDays(today, 7);
    return expense > today7days;
  });
  return (
    <ExpensesOutput expenses={recentExpenses} periodName={"Last 7 Days"} />
  );
}

export default RecentExpenses;
