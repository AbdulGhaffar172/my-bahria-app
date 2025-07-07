import React from 'react';
import { Text, TouchableOpacity, View, Image, Dimensions, StyleSheet} from 'react-native';

const abc = Dimensions.get('window');

function OneTapCard({
  imageDimensions = { HEIHGT: 30, WIDTH: 30 },
  IMAGE = require('../Drawables/newIcons/play.png'),
  TITLE = 'Define Title',
  bgColor = 'transparent',
  sendRequest,
  navigation,
}) {
  const { HEIHGT, WIDTH } = imageDimensions;

  const handlePress = () => {
    if (sendRequest === 'CardOneComponent') {
      if (TITLE === 'Services') {
        navigation.navigate('Services');
      } else if (TITLE === 'Construction') {
        navigation.navigate('Constructionupdate');
      } else {
        navigation.navigate('CardOneComponent', { item: TITLE });
      }
    } else {
      navigation.navigate('Directories', { cardTitle: TITLE });
    }
  };

  return (
    <TouchableOpacity onPress={handlePress} style={styles.cardContainer}>
      <View style={[styles.imageWrapper, { backgroundColor: bgColor }]}>
        <Image style={{ height: HEIHGT, width: WIDTH }} source={IMAGE} />
      </View>
      <Text style={styles.titleText}>{TITLE}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageWrapper: {
    height: 42,
    width: 42,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleText: {
    fontSize: 11,
    height:40,
    width: 80,  
    textAlign: 'center',
    color: '#000',
    paddingVertical: 6,
  },
});

export default OneTapCard;


// import React from 'react';
// import {Text, TouchableOpacity, View, Image, Dimensions} from 'react-native';

// const abc = Dimensions.get('window');

// function OneTapCard(props) {
//   const Default_Dimensions = {
//     HEIHGT: 30,
//     WIDTH: 30,
//   };

//   const {HEIHGT, WIDTH} =
//     props.imageDimensions === undefined || null
//       ? Default_Dimensions
//       : props.imageDimensions;

//   const IMAGE =
//     props.IMAGE === undefined
//       ? require('../Drawables/newIcons/play.png')
//       : props.IMAGE;

//   const TITLE = props.TITLE === undefined ? 'Define Title' : props.TITLE;

//   const backgroundColor =
//     props.bgColor === undefined ? 'transparent' : props.bgColor;
//   const comingRequest = props.sendRequest;
//   return (
//     <TouchableOpacity
//       onPress={() => {
//         comingRequest === 'CardOneComponent'
//           ? props.TITLE === 'Services'
//             ? props.navigation.navigate('Services')
//             ? props.TITLE === 'Constructionupdate'
//             ? props.navigation.navigate('Constructionupdate') 
//           : props.navigation.navigate('CardOneComponent', {item: props.TITLE})
//           : props.navigation.navigate('Directories', {cardTitle: TITLE});
//       }}
//       style={{
//         flex: 1,
//         alignItems: 'center',
//         justifyContent: 'center',
//       }}>
//       <View
//         style={{
//           height: 42,
//           width: 42,
//           borderRadius: 5,
//           backgroundColor: backgroundColor,
//           alignItems: 'center',
//           justifyContent: 'center',
//         }}>
//         <Image style={{height: HEIHGT, width: WIDTH}} source={IMAGE} />
//       </View>

//       <Text style={{fontSize: 11, color: '#000', paddingVertical: 6}}>
//         {TITLE}
//       </Text>
//     </TouchableOpacity>
//   );
// }

// export default OneTapCard;  