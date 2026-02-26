import {StyleSheet, View, Text, Image, Button} from 'react-native';

export default function App() {
  return (
<View style={style.conteiner}>

<Image
source={{uri:"https://static.todamateria.com.br/upload/ba/nd/bandeiradobrasil-2-cke.jpg"}}
style={style.foto}
/>
  <Text>
   Kak dela !
  </Text>

  <Button
  title='CLICK AQUI!'
  onPress={()=>{
    alert("Erro")
  }}
  />
</View>

  );
}
const style = StyleSheet.create({
  conteiner: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 4,
    borderColor: "red",
    borderRadius: 10,
  },
  foto: {
    width: 200,
    height: 200,
    resizeMode: "contain",

  }
});
