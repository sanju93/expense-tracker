import { View, Text, StyleSheet } from "react-native";
import { useState } from "react";
import Input from "./Input";
import Button from "../UI/Button";

function ManageExpenseForm({
  expenseId,
  cancelHandler,
  confirmHandler,
  defaultValues,
}) {
  const [inputValues, setInputValues] = useState({
    amount: String(defaultValues?.amount) ?? "",
    date: String(defaultValues?.date) ?? "",
    description: defaultValues?.description ?? "",
  });
  console.log(defaultValues);
  function inputValueHandler(inputIdentifier, text) {
    setInputValues((prev) => ({ ...prev, [inputIdentifier]: text }));
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>View Expenses</Text>
      <View style={styles.inputRow}>
        <Input
          style={styles.rowInput}
          label="Amount"
          textInputConfig={{
            keyboardType: "decimal-pad",
            onChangeText: (value) => inputValueHandler("amount", value),
            value: inputValues.amount,
          }}
        />

        <Input
          label="Date"
          style={styles.rowInput}
          textInputConfig={{
            keyboardType: "default",
            placeholder: "YYYY-MM-DD",
            maxLength: 10,
            onChangeText: (value) => inputValueHandler("date", value),
            value: inputValues.date,
          }}
        />
      </View>
      <Input
        label="Description"
        textInputConfig={{
          multiline: true,
          onChangeText: (value) => inputValueHandler("description", value),
          value: inputValues.description,
          //   autocorrect: false,
        }}
      />
      <View style={styles.buttons}>
        <Button style={styles.button} mode={"flat"} onPress={cancelHandler}>
          Cancel
        </Button>
        <Button
          style={styles.button}
          onPress={() =>
            confirmHandler({
              amount: +inputValues.amount,
              date: new Date(inputValues.date),
              description: inputValues.description,
            })
          }
        >
          {expenseId ? "Update" : "Add"}
        </Button>
      </View>
    </View>
  );
}

export default ManageExpenseForm;

const styles = StyleSheet.create({
  container: {
    marginTop: 75,
  },
  inputRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  rowInput: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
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
