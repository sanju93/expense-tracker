import { View, Text } from "react-native";
import Input from "./Input";
function ManageExpenseForm() {
  function amountChangeHandler() {}
  function dateChangeHandler() {}
  return (
    <View>
      <Input
        label="Amount"
        textInputConfig={{
          keyboardType: "decimal-pad",
          onChangeText: amountChangeHandler,
        }}
      />
      <Input
        label="Date"
        textInputConfig={{
          keyboardType: "default",
          placeholder: "YYYY-MM-DD",
          maxLength: 10,
          onChangeText: dateChangeHandler,
        }}
      />
      <Input
        label="Description"
        textInputConfig={{
          multiline: true,
          //   autocorrect: false,
        }}
      />
    </View>
  );
}

export default ManageExpenseForm;
