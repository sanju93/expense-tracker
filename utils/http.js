import axios from "axios";
export function storeExpenses(expensesData) {
  axios.post(
    "https://react-native-ad2e2-default-rtdb.asia-southeast1.firebasedatabase.app/expenses.json",
    expensesData
  );
}

export function getExpenses() {
  return axios.get(
    "https://react-native-ad2e2-default-rtdb.asia-southeast1.firebasedatabase.app/expenses.json"
  );
}
