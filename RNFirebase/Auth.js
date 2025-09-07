import React, { useState, useEffect } from 'react';
import { View, Text,Button } from 'react-native';
import auth from '@react-native-firebase/auth';
import PhoneSignIn from './PhoneSignIn';

const Auth = ()=>{
     // Set an initializing state whilst Firebase connects
  const [initializing, setInitializing] = useState(true);
  const [user, setUser] = useState();

  // Handle user state changes
  function onAuthStateChanged(user) {
      console.log("Auth user => ",user);
    setUser(user);
    if (initializing) setInitializing(false);
  }

  useEffect(() => {
    const subscriber = auth().onAuthStateChanged(onAuthStateChanged);
    return subscriber; // unsubscribe on unmount
  }, []);

  logout=()=>{
    auth()
    .signOut()
    .then(() => console.log('User signed out!'));
  }

  if (initializing) return null;

  if (!user) {
    return (
      <View>
        <Text>Login</Text>
        <PhoneSignIn/>
      </View>
    );
  }

  return (
    <View>
      <Text>Welcome {user.email}</Text>
      <Button title={"Log out"} onPress={logout}/>
    </View>
  );
}
export default Auth;