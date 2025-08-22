import { useState } from "react"
import {ScrollView, View, Text, TouchableOpacity,StyleSheet, Modal, TextInput,FlatList,Alert} from "react-native"
import {saveTransactions, loadTransactions} from "../Data/Storage"

export default function HomeScreen({ navigation }) {

  const [modalVisible, setModalVisible] = useState(false);
  const [expenseInput, setExpenseInput] = useState('');
  const [expenses, setExpenses] = useState([]);
  const [editingExpenseId, setEditingExpenseId] = useState(null);

  const [incomeModalVisible, setIncomeModalVisible] = useState(false);
  const [incomeInput, setIncomeInput] = useState('');
  const [incomes, setIncomes] = useState([]);
  const [editingIncomeId, setEditingIncomeId] = useState(null);

  const totalExpenses = expenses.reduce((sum, item) => sum + item.amount, 0);
  const totalIncomes = incomes.reduce((sum, item) => sum + item.amount, 0);

  const deleteExpense = (id) => {
  setExpenses(currentExpenses => currentExpenses.filter(item => item.id !== id));
};

const deleteIncome = (id) => {
  setIncomes(currentIncomes => currentIncomes.filter(item => item.id !== id));
};

const editExpense = (id) => {
  const expenseToEdit = expenses.find(item => item.id === id);
  if (expenseToEdit) {
    setExpenseInput(expenseToEdit.amount.toString());
    setEditingExpenseId(id); 
    setModalVisible(true); 
  }
};

const editIncome = (id) => {
const incomeToEdit = incomes.find(item => item.id === id);
if (incomeToEdit){
  setIncomeInput(incomeToEdit.amount.toString());
  setEditingIncomeId(id);
  setIncomeModalVisible(true);
}
}


const openModal = () => {
  setExpenseInput('');
  setModalVisible(true);
};
const openIncomeModal = () => {
  setIncomeInput('');
  setIncomeModalVisible(true);
};

  const confirmExpense = () => {
  const amount = parseFloat(expenseInput);
  if (isNaN(amount) || amount <= 0) {
    Alert.alert('Invalid amount', 'Please enter a valid positive number');
    return;
  }

  if (editingExpenseId) {
    setExpenses((currentExpenses) =>
      currentExpenses.map((item) =>
        item.id === editingExpenseId ? { ...item, amount } : item
      )
    );
    setEditingExpenseId(null);
  } else {
    setExpenses((currentExpenses) => [
      ...currentExpenses,
      { id: Date.now().toString(), amount },
    ]);
  }

  setModalVisible(false);
};


  const confirmIncome = () => {
  const amount = parseFloat(incomeInput);
  if (isNaN(amount) || amount <= 0) {
    Alert.alert('Invalid amount', 'Please enter a valid positive number');
    return;
  }

  if(editingIncomeId){
    setIncomes((currentIncomes) =>
      currentIncomes.map((item) =>
        item.id === editingIncomeId ? {...item, amount} : item
      )
    ) ;
    setEditingIncomeId(null);
  }else{
  setIncomes((currentIncomes) => [
    ...currentIncomes,
    { id: Date.now().toString(), amount },
  ]);
  }
  setIncomeModalVisible(false);
};

  const renderExpense = ({ item }) => (
    <View style={styles.expenseItem}>
      <Text style={styles.expensesText}>Expense: ${item.amount.toFixed(2)}</Text>
      <TouchableOpacity onPress={() => deleteExpense(item.id)} style={styles.deleteButton}>
      <Text style={styles.deleteButtonText}>Delete</Text>
    </TouchableOpacity>
    <TouchableOpacity onPress={() => editExpense(item.id)}
    style={styles.editButton}>
    <Text style={styles.editButtonText}>Edit</Text>
    </TouchableOpacity>
    </View>
  );
  const renderIncome = ({ item }) => (
  <View style={styles.expenseItem}>
    <Text style={styles.expensesText}>Income: ${item.amount.toFixed(2)}</Text>
     <TouchableOpacity onPress={() => deleteIncome(item.id)} style={styles.deleteButton}>
      <Text style={styles.deleteButtonText}>Delete</Text>
    </TouchableOpacity>
     <TouchableOpacity onPress={() => editIncome(item.id)}
    style={styles.editButton}>
    <Text style={styles.editButtonText}>Edit</Text>
    </TouchableOpacity>
  </View>
);


  return (
    
        <ScrollView style={styles.all} contentContainerStyle={{ paddingBottom: 50 }}>
    <View style={styles.header}> 
    <Text style={styles.headerText}>TRANSACTIONS</Text>
    </View>
  <View style={styles.container}>  
    <TouchableOpacity onPress={openModal}>
    <Text style={styles.first}>Add Expense</Text>
    </TouchableOpacity>
    <TouchableOpacity onPress={openIncomeModal}>
    <Text style={styles.second}>Add Income</Text>
    </TouchableOpacity>
  </View>

<View style={styles.container}>
  <TouchableOpacity onPress={() => saveTransactions(expenses, incomes)} style={styles.saveButton}>
<Text style={styles.buttonLabel}>SAVE TRANSACTIONS </Text>
</TouchableOpacity>
  <TouchableOpacity onPress={() => loadTransactions(setExpenses, setIncomes, expenses, incomes)} style={styles.loadButton}>
<Text style={styles.buttonLabel}>LOAD TRANSACTIONS </Text>
</TouchableOpacity>
</View>

<View style={{ marginTop: 30, paddingHorizontal: 20 }}>
  <FlatList
    data={expenses}
    keyExtractor={(item) => item.id}
    renderItem={renderExpense}
    ListEmptyComponent={<Text>No expenses added yet</Text>}
  />
  <Text style={styles.totalText}>Total Expenses: ${totalExpenses.toFixed(2)}</Text>
</View>
<View style={{ marginTop: 30, paddingHorizontal: 20 }}>
  <FlatList
    data={incomes}
    keyExtractor={(item) => item.id}
    renderItem={renderIncome}
    ListEmptyComponent={<Text>No incomes added yet</Text>}
  />
  <Text style={styles.totalText}>Total Incomes: ${totalIncomes.toFixed(2)}</Text>
  <TouchableOpacity onPress={() => navigation.navigate('Login')} style={styles.logOutButton}>
    <Text style={styles.logOutText}>Log Out</Text>
  </TouchableOpacity>
</View>
    <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalBackground}>
          <View style={styles.modalContainer}>
            <Text style={{ fontWeight: 'bold', fontSize: 18, marginBottom: 10 }}>
              Enter Expense Amount
            </Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              placeholder="e.g. 25.50"
              value={expenseInput}
              onChangeText={setExpenseInput}
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, { backgroundColor: '#ccc' }]}
                onPress={() => setModalVisible(false)}
              >
                <Text>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.modalButton, { backgroundColor: '#007AFF' }]}
                onPress={confirmExpense}
              >
                <Text style={{ color: 'white' }}>Confirm</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
      <Modal visible={incomeModalVisible} animationType="slide" transparent>
  <View style={styles.modalBackground}>
    <View style={styles.modalContainer}>
      <Text style={{ fontWeight: 'bold', fontSize: 18, marginBottom: 10 }}>
        Enter Income Amount
      </Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="e.g. 100.00"
        value={incomeInput}
        onChangeText={setIncomeInput}
      />
      <View style={styles.modalButtons}>
        <TouchableOpacity
          style={[styles.modalButton, { backgroundColor: '#ccc' }]}
          onPress={() => setIncomeModalVisible(false)}
        >
          <Text>Cancel</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.modalButton, { backgroundColor: '#007AFF' }]}
          onPress={confirmIncome}
        >
          <Text style={{ color: 'white' }}>Confirm</Text>
        </TouchableOpacity>
      </View>
    </View>
  </View>
</Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  all: {
    flex: 1,
    backgroundColor: '#e6e0e0ff',
  },
  header: {
    paddingTop: 70,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerText: {
    fontWeight: 'bold',
    fontSize: 20,
  },
  container: {
    marginTop: 70,
    flexDirection: 'row',
  },
  first: {
    marginLeft: 40,
    marginRight: 80,
    borderWidth: 3,
    borderColor: '#f21515',
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: '#fb9191ff',
    alignItems: 'center',
    fontSize: 14,
  fontWeight: 'bold',
  },
  second: {
    borderWidth: 3,
    borderColor: '#f21515',
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: '#fb9191ff',
    alignItems: 'center',
    fontSize: 14,
  fontWeight: 'bold',
  },
  buttonText: {
    fontSize: 16,
    color: '#000',
  },
  expenseItem: {
    padding: 10,
    borderBottomColor: '#ccc',
    borderBottomWidth: 1,
  },
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '80%',
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    elevation: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#777',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 16,
    marginBottom: 15,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  modalButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  saveButton: {
  marginLeft: 10,
  marginRight: 10,
  borderWidth: 3,
  borderColor: '#007AFF',
  borderRadius: 20,
  paddingVertical: 10,
  paddingHorizontal: 20,
  backgroundColor: '#e6f0ff',
  alignItems: 'center',
},
loadButton: {
  borderWidth: 3,
  borderColor: '#28a745',
  borderRadius: 20,
  paddingVertical: 10,
  paddingHorizontal: 20,
  backgroundColor: '#e6ffe6',
  alignItems: 'center',
},
buttonLabel: {
  fontSize: 14,
  fontWeight: 'bold',
  color: '#000',
},
  totalsContainer: {
    marginTop: 20,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  totalText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 5,
    color: '#333',
  },
  deleteButton: {
  marginLeft: 90,
  marginRight:70,
  backgroundColor: '#ff4444',
  paddingVertical: 5,
  borderRadius: 9,
  justifyContent: 'center',
  alignItems: 'center',
},
deleteButtonText: {
  color: 'white',
  fontWeight: 'bold',
},
editButtonText: {
  color: 'white',
  fontWeight: 'bold',
},
editButton: {
  marginLeft: 90, 
   marginRight:70,
  marginTop:10,
  backgroundColor: '#007AFF', 
  paddingVertical: 5,
  borderRadius: 9,
  justifyContent: 'center',
  alignItems: 'center',
},
expensesText: {
  fontWeight: 'bold',
  fontSize: 16,    
  textAlign: 'center', 
  paddingBottom:10,
},
logOutButton: {
  backgroundColor: '#E53935',  
  borderRadius: 12,          
  marginHorizontal: 90,
  marginTop: 50,
  paddingVertical: 14,        
  shadowColor: '#000',
},
logOutText: {
  textAlign: 'center',
  color: 'white',
  fontSize: 18,
  fontWeight: 'bold',
  letterSpacing: 2,
},
});