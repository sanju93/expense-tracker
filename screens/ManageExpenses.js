import { Text, View, StyleSheet, Alert } from "react-native";
import { useLayoutEffect, useContext } from "react";
import { GlobalStyles } from "../constants/styles";
import IconButton from "../components/UI/IconButton";
import Button from "../components/UI/Button";
import { ExpensesContext } from "../store/expenses-context";
import ManageExpenseForm from "../components/ManageExpense/ManageExpenseForm";
import { getExpenses, storeExpenses } from "../utils/http";

function ManageExpenses({ route, navigation }) {
  const { addExpenses, deleteExpenses, updateExpenses, expenses } =
    useContext(ExpensesContext);
  const expenseId = route.params?.expenseId;

  const selectedExpense = expenses.find((expense) => expense.id === expenseId);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: expenseId ? "Edit Expense" : "Add Expense",
    });
  }, [navigation]);

  function deleteExpense() {
    deleteExpenses(expenseId);
    navigation.goBack();
  }

  function cancelHandler() {
    navigation.goBack();
  }

  function confirmHandler(expenseData) {
    if (expenseId) {
      updateExpenses(expenseId, expenseData);
    } else {
      storeExpenses(expenseData);
      addExpenses(expenseData);
    }
    navigation.goBack();
  }

  return (
    <View style={styles.container}>
      <ManageExpenseForm
        cancelHandler={cancelHandler}
        confirmHandler={confirmHandler}
        expenseId={expenseId}
        defaultValues={selectedExpense}
      />

      {expenseId && (
        <View style={styles.deleteContainer}>
          <IconButton
            icon="trash"
            color={GlobalStyles.colors.error500}
            size={25}
            onPress={deleteExpense}
          />
        </View>
      )}
    </View>
  );
}

export default ManageExpenses;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: GlobalStyles.colors.primary800,
  },
  deleteContainer: {
    marginTop: 16,
    paddingTop: 8,
    borderTopWidth: 2,
    borderTopColor: GlobalStyles.colors.primary200,
    alignItems: "center",
  },
});
