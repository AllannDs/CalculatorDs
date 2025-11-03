import { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native';

export default function App() {

  const [operation, setOperation] = useState("");
  const [operation2, setOperation2] = useState("");
  const [result, setResult] = useState(0);

  const handlePress = (operator) => {
    if (operator === '+') {
      setResult(operation + operation2)
    }

    if (operator === '-') {
      setResult(operation - operation2)
    }

    if (operator === '*') {
      setResult(operation * operation2)
    }

    if (operator === '/') {
      if(operation2 == 0) {
        alert("Não é possível dividir por zero!")
        return;
      } else {
        setResult(operation / operation2)
      }
    }

    if(operator === '%') {
      setResult(operation * operation2 / 100)
    }

    if(operator === "x²") {
      setOperation2("")
      setResult(operation ** 2)
    }

    if (operator === "√") {
      setOperation2("")
      setResult(Math.sqrt(operation))
    }

    if (operator === 'CE') {
      setOperation("")
      setOperation2("")
      setResult(0)
    }
  }

  const buttons = [ '+', '-', '*' ,'/', "%", "x²", "√", "CE"];

  return (
    <View style={styles.container}>
      <View style={styles.principal}>
        <View style={styles.infos}> 
            <TextInput style={styles.input} value={String(operation)} caretHidden={false} onChangeText={(value) => {
              const num = 
              parseFloat(value.replace(',', '.'));
              setOperation(isNaN(num) ? 0 : num);
            }}/>
            <TextInput style={styles.input} value={String(operation2)} caretHidden={false} onChangeText={(value) => {
              const num = 
              parseFloat(value.replace(',', '.'));
              setOperation2(isNaN(num) ? 0 : num);
            }}/>
        </View>
            
        <View style={styles.btnGroup}>
          {buttons.map((item, index) => (
            <TouchableOpacity key={index} style={styles.button} onPress={() => handlePress(item)}> 
              <Text style={styles.textBtn}>{item}</Text>
            </TouchableOpacity>
            ))}
        </View>
        <Text style={styles.texts}>{result}</Text>
      </View>
       
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#363942ff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  principal: {
    width:'100%',
    maxWidth: 480,
    backgroundColor: '#f6f6f6',
    alignItems: 'center',
    padding: 0,
    borderRadius: 10,
    paddingHorizontal: 0,
    paddingVertical:18,
  },

  infos: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    padding:0,
    alignItems:'center',
    paddingHorizontal: 0,
  },

  texts: {
    fontSize: 25,
    fontWeight: 700,
    paddingVertical: 10,
    color: '#1b1b1bff'
  },

  btnGroup: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap', 
    justifyContent: 'space-between',
    paddingHorizontal: 12,
  },

  button: {
    backgroundColor: 'white',
    width: '22%',           
    aspectRatio: 1,        
    marginVertical: 5,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },

  textBtn: {
    fontSize: 25,
    fontWeight: 700,
    color: '#4d4d4dff'
  },

  input: {
    width: '90%',
    height: 100,   
    borderWidth: 0,
    borderColor: '#2b2929ff',
    marginHorizontal: 10,
    marginVertical: 10,
    fontSize: 25,
    color: '#4d4d4dff',
    textAlign: 'right',
    backgroundColor: 'white',
    outlineColor: '#c7c7c7ff',
    borderRadius: 15,
    fontWeight: 500,
  },
});
