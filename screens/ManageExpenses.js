import { Text, View, StyleSheet } from "react-native";
import { useLayoutEffect, useContext } from "react";
import { GlobalStyles } from "../constants/styles";
import IconButton from "../components/UI/IconButton";
import Button from "../components/UI/Button";
import { ExpensesContext } from "../store/expenses-context";
import ManageExpenseForm from "../components/ManageExpense/ManageExpenseForm";

function ManageExpenses({ route, navigation }) {
  const { addExpenses, deleteExpenses, updateExpenses } =
    useContext(ExpensesContext);
  const expenseId = route.params?.expenseId;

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

  function confirmHandler() {
    if (expenseId) {
      updateExpenses(expenseId, {
        description: "a rolex watch",
        amount: 78.0,
        date: new Date(),
      });
    } else {
      addExpenses({
        date: new Date(),
        description: "A shoe",
        amount: 900.0,
      });
    }
    navigation.goBack();
  }

  return (
    <View style={styles.container}>
      <ManageExpenseForm />
      <View style={styles.buttons}>
        <Button style={styles.button} mode={"flat"} onPress={cancelHandler}>
          Cancel
        </Button>
        <Button style={styles.button} onPress={confirmHandler}>
          {expenseId ? "Update" : "Add"}
        </Button>
      </View>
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

  buttons: {
    flexDirection: "row",
    justifyContent: "center",
  },
  button: {
    minWidth: 120,
    marginHorizontal: 8,
  },
});
