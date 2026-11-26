import {
  Button,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

import {useState} from 'react';

import { liste } from './assets/libs/donnees.js';

function Galerie() {
  let [index, setIndex] = useState(0);
  let [scroll, setScroll] = useState(false);

  let styleDesc = scroll ? styles.descVisible : styles.descInvisible;

  function gestion() {
    if (index + 1 != liste.length) {
      setIndex(index + 1);
    } else {
      setIndex(0);
    }
  }

  function gestionPrecedent() {
    if (index > 0) {
      setIndex(index - 1);
    } else {
      setIndex(liste.length - 1);
    }
  }
  
  function gestionScroll() {
    setScroll(!scroll);
  }
  

  let oeuvre = liste[index];
  const image = { uri: oeuvre.url };
  return (
    <ScrollView contentContainerStyle={styles.main}>
      <View style={styles.main}>
        <View style={styles.flex}>
          <Pressable onPress={gestionPrecedent} style={styles.bouton}><Text style={styles.text}>Précédent</Text></Pressable>
          <Pressable onPress={gestion} style={styles.bouton}><Text style={styles.text}>Suivant</Text></Pressable>
        </View>
        
        <Text>
          {oeuvre.name + " de " +oeuvre.artist}
        </Text>
        <Text>  
          ({index + 1} de {liste.length})
        </Text>
        <Image style={styles.image}
          source={image} 
          
        />
        <TouchableOpacity onPress={gestionScroll} style={styles.bouton}><Text style={styles.text}>Afficher Descritpion</Text></TouchableOpacity>
        <View style={styleDesc}><Text>{oeuvre.desc}</Text></View>
      </View>
    </ScrollView>
  );
}


const styles = StyleSheet.create(
  {
    image : {
      width:160,
      height:160,
    },

    main : {
      flex:1,
      alignItems:'center',
      justifyContent:'center',
      marginTop:20
    },

    flex : {
      flexDirection:'row'
    },

    bouton : {
      margin:10,
      paddingHorizontal:40,
      paddingVertical:20,
      borderRadius:5,
      backgroundColor:'black',
    },

    text : {
      color:'white'
    },

    descVisible : {
      display:'flex',
    },

    descInvisible : {
      display:'none',
    }
  }
)
export default Galerie;

