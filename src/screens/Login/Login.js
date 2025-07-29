import {
  View,
  SafeAreaView,
  Image,
  Text,
  ToastAndroid,
  ActivityIndicator,
  Modal,
  Touchable,
  TouchableOpacity,
  Linking
} from 'react-native';
import React, {Component, useState, useReducer, useEffect} from 'react';
import auth from '@react-native-firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
// import {} from 'react-native-elements';
// import {TextInput} from 'react-native-paper';
import {TextInput} from 'react-native-paper';
import NetInfo from '@react-native-community/netinfo';
import styles from './styles';
import {CheckBox} from 'react-native-elements/dist/checkbox/CheckBox';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import CustomButton from '../../utils/CustomButton';
import {APIS} from '../../utils/URLS/Urls';
import {
  ConstantReducer,
  constant_initialstate,
} from '../../redux/Reducers/Constant.reducer';
import {USER_DATA, USER_TOKEN} from '../../redux/Constant/Constant.action';
import {setToken, setUserData} from '../../redux/Constant/Constant.action';
import {useDispatch, useSelector, useStore} from 'react-redux';
import {store} from '../../redux/store';
import {ACTION_PROFILE_IMAGE} from '../../redux/tabs_handler/actionTypes';
import {GoogleSignin,  statusCodes} from '@react-native-google-signin/google-signin';
// ACTION_PROFILE_IMAGE
function Login(props) {
  const [isOffline, setOfflineStatus] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [PasswordVisibility, setPasswordVisibility] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [user_email, setuser_email] = useState();
  const [user_password, setuser_password] = useState();
  const [isLoading, setisLoading] = useState(false);
  const [googleSigningIn, setGoogleSigningIn] = useState(false);
  const [googleUserInfo, setGoogleUserInfo] = useState(null);
  const dispatch = useDispatch();
  const states = useSelector(state => state.ConstantReducer);
  useEffect(() => {
    const removeNetInfoSubscription = NetInfo.addEventListener(state => {
      const offline = !(state.isConnected && state.isInternetReachable);
      setOfflineStatus(offline);
      setModalVisible(offline);
    });
    return () => removeNetInfoSubscription();
  }, []);

  const loginSuccess = () => {
    user_email && user_password
      ? loginUser()
      : ToastAndroid.show(
          'One of the input field is empty',
          ToastAndroid.SHORT,
        );
  };
useEffect(() => {
    GoogleSignin.configure({
      webClientId: '784320930337-3mhrvbodfnk2jd15csj7qol8cbruijab.apps.googleusercontent.com',
    });
  }, []);

const handleGoogleLogin = async () => {
  if (googleSigningIn) return;

  try {
    setGoogleSigningIn(true);

    await GoogleSignin.hasPlayServices();
    await GoogleSignin.signOut(); // optional but ensures clean session
    const userInfo = await GoogleSignin.signIn();
    const idToken = userInfo?.idToken;

    const googleCredential = auth.GoogleAuthProvider.credential(idToken);
    const firebaseResult = await auth().signInWithCredential(googleCredential);
    const { user } = firebaseResult;

    const payload = {
      identifier: user.email,
      name: user.displayName,
      role: 'user',
      token: '',
      photo: user.photoURL ?? null,
    };

    const response = await fetch('https://mybahria.com.pk/api/firebase/login', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json();
    console.log('Backend login result:', data);
    console.log('Token:', data.token)
    if (data?.user) {
      const token = data.token;

      // Save to Redux
      dispatch({
        type: USER_DATA,
        payload: {
          token,
          user: data.user,
          ProfileImage: data.user?.avatar,
        },
      });

      // Save to AsyncStorage
      await AsyncStorage.setItem('userToken', token);
      await AsyncStorage.setItem('userData', JSON.stringify(data.user));

      if (data.user.verified === 'Yes') {
        ToastAndroid.show('Login Successful', ToastAndroid.SHORT);
        props.navigation.navigate('BottomTab');
      } else {
        ToastAndroid.show(
          'Your email is not verified. Please verify to access the portal.',
          ToastAndroid.SHORT
        );
      }
    } else {
      ToastAndroid.show('Login failed. Please try again.', ToastAndroid.SHORT);
    }
  } catch (error) {
    console.error('Google Sign-In Error:', error);
    ToastAndroid.show(error.message || 'Sign-In Error', ToastAndroid.SHORT);
  } finally {
    setGoogleSigningIn(false);
  }
};


  function managePasswordVisibility() {
    setPasswordVisibility(!PasswordVisibility);
  }

  function rememberCheckHandler() {
    setIsChecked(!isChecked);
  }

  function verifyScreen() {
    props.navigation.navigate('verification');
  }

  const login = ({token, user}) => {
    console.log('User', user);
    dispatch({
      type: USER_DATA,
      payload: {token, user, ProfileImage: user?.avatar},
    });
    console.log('usertoken', token);
     
    if (token) {
      ToastAndroid.show('Logged in Successfully', ToastAndroid.SHORT);
    } else {
      ToastAndroid.show('Username and Password Invalid', ToastAndroid.SHORT);
    }
  };
  const loginUser = async () => {
    setisLoading(true);
    const params = {
      email: user_email,
      password: user_password,
    };
    const data = await fetch(APIS.login, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(params),
    })
      .then(res => res.json())
      .then(res => {
        console.log(res);
        return res;
      })
      .catch(res => console.log(res))
      .finally(() => {
        setisLoading(false);
      });
    data['message'] === 'invalid credentials'
      ? ToastAndroid.show('Username and Password Invalid', ToastAndroid.SHORT)
      : data['user']?.verified === 'Yes'
      ? await login(data)
      : ToastAndroid.show(
          'Your email is not verified. Please verify the email to access the portal.',
          ToastAndroid.SHORT,
        );
  };

  return (
    <SafeAreaView>
      {isLoading ? (
        <View
          style={{
            backgroundColor: '#00000099',
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: 0,
            right: 0,
            zIndex: 1,
            justifyContent: 'center',
          }}>
          <ActivityIndicator size="large" color="red" />
        </View>
      ) : null}
      <View style={styles.containerView}>
        {/* <Loader loading={this.state.loading} /> */}

        <View style={styles.logoView}>
          <Image
            style={styles.thumnailStyle}
            source={require('../../Drawables/logo.png')}
          />
        </View>

        <View style={{width: '90%'}}>
          <TextInput
            theme={{colors: {text: '#000', primary: 'red'}}}
            value={user_email}
            onChangeText={val => setuser_email(val)}
            keyboardType="email-address"
            placeholderTextColor="#929294"
            style={styles.inputStyle}
            label="Email"
          />

          <TextInput
            theme={{colors: {text: '#000', primary: 'red'}}}
            placeholderTextColor="#929294"
            style={styles.inputStyle}
            value={user_password}
            onChangeText={val => setuser_password(val)}
            label="Password "
            secureTextEntry={PasswordVisibility}
            right={
              <TextInput.Icon
                name={() => (
                  <FontAwesome
                    name={PasswordVisibility ? 'eye' : 'eye-slash'}
                    style={{color: 'black', fontSize: 18}}
                  />
                )}
                onPress={() => {
                  managePasswordVisibility();
                }}
              />
            }
          />
        </View>

        <View style={styles.checkboxContainer}>
          <CheckBox
            onPress={() => rememberCheckHandler()}
            checked={isChecked}
            checkedColor="red"
            style={styles.checkbox}
          />
          <Text style={styles.label}>Remember Me?</Text>
        </View>
        <View style={styles.forgotCont}>
          <Text
            style={styles.signUP}
            onPress={() => props.navigation.navigate('SignUp')}>
            Don't have account? Sign up
          </Text>
          <Text
            style={styles.forgotPassword}
            onPress={() => props.navigation.navigate('forgetPassword')}>
            Forgot password?
          </Text>
        </View>

        <CustomButton
          btnTitleStyle={styles.loginText}
          style={styles.loginBtn}
          title="Login"
          bgColor="#D10404"
          // OnPRESS={() => verifyScreen()}
          OnPRESS={loginSuccess}
        />
        <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 20}}>
<TouchableOpacity onPress={handleGoogleLogin} >
  <Image source={require('../../Assets/Images/google.png')} style={{height: 40, width: 40}} />
</TouchableOpacity>
<TouchableOpacity >
  <Image source={require('../../Assets/Images/facebook.jpg')} style={{height: 57, width: 40, backgroundColor:'white'}} />
</TouchableOpacity>
</View>
        
        <Modal visible={modalVisible} animationInTiming={600} transparent>
          <View style={styles.modal}>
            <View style={styles.modalContainer}>
              <Text style={styles.modalTitle}>Connection Error</Text>
              <Text style={styles.modalText}>
                Oops! Looks like your device is not connected to the Internet.
              </Text>
            </View>
          </View>
        </Modal>
      </View>
    </SafeAreaView>
  );
}

export default Login;
