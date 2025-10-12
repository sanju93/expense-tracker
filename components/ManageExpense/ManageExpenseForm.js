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
    amount: {
      value: defaultValues?.amount ? defaultValues.amount.toString() : "",
      isValid: true,
    },
    date: {
      value: defaultValues?.date
        ? defaultValues.date.toISOString().slice(0, 10)
        : "",
      isValid: true,
    },
    description: {
      value: defaultValues?.description ? defaultValues.description : "",
      isValid: true,
    },
  });

  function inputValueHandler(inputIdentifier, text) {
    setInputValues((prev) => ({
      ...prev,
      [inputIdentifier]: { value: text, isValid: true },
    }));
  }

  function submitHanlder() {
    const amountValid = !isNaN(inputValues.amount.value);
    const dateValid =
      new Date(inputValues.date.value).toString() !== "Invalid Date";
    const descriptionValid = inputValues.description.value.trim().length > 0;
    console.log(new Date(inputValues.date.value));
    if (!amountValid || !dateValid || !descriptionValid) {
      // Alert.alert("Invalid Information", "Please Fill the form Coorect Way");

      setInputValues((prev) => {
        return {
          amount: { value: prev.amount.value, isValid: amountValid },
          date: { value: prev.date.value, isValid: dateValid },
          description: {
            value: prev.description.value,
            isValid: descriptionValid,
          },
        };
      });
      return;
    }

    confirmHandler({
      amount: +inputValues.amount.value,
      date: new Date(inputValues.date.value),
      description: inputValues.description.value,
    });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>View Expenses</Text>
      <View style={styles.inputRow}>
        <Input
          style={styles.rowInput}
          label="Amount"
          invalid={!inputValues.amount.isValid}
          textInputConfig={{
            keyboardType: "decimal-pad",
            onChangeText: (value) => inputValueHandler("amount", value),
            value: inputValues.amount.value,
          }}
        />

        <Input
          label="Date"
          style={styles.rowInput}
          invalid={!inputValues.date.isValid}
          textInputConfig={{
            keyboardType: "default",
            placeholder: "YYYY-MM-DD",
            maxLength: 10,
            onChangeText: (value) => inputValueHandler("date", value),
            value: inputValues.date.value,
          }}
        />
      </View>
      <Input
        label="Description"
        invalid={!inputValues.description.isValid}
        textInputConfig={{
          multiline: true,
          onChangeText: (value) => inputValueHandler("description", value),
          value: inputValues.description.value,
          //   autocorrect: false,
        }}
      />
      <View style={styles.buttons}>
        <Button style={styles.button} mode={"flat"} onPress={cancelHandler}>
          Cancel
        </Button>
        <Button style={styles.button} onPress={submitHanlder}>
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
