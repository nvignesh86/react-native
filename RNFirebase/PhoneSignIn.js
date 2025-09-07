import React, { useState } from 'react';
import { Button, TextInput,Text } from 'react-native';
import auth from '@react-native-firebase/auth';

 const PhoneSignIn =()=> {
  // If null, no SMS has been sent
  const [confirm, setConfirm] = useState(null);

  const [code, setCode] = useState('');
  const [error, setError] = useState(null);
  const [phoneNumber, setPhoneNumber] = useState(null);

  // Handle the button press
 signInWithPhoneNumber=()=> {
   // const confirmation = 
    auth().signInWithPhoneNumber(phoneNumber).then((confirmation)=>{
        console.log("confirmation",confirmation);
        setConfirm(confirmation);
    },(error)=>{
        console.log("error=>",error.message);
        setError(error.message);
    });
   
  }

   confirmCode=()=> {
         console.log("confirmation",confirm);
         confirm.confirm(code).then(()=>{},(error)=>{
            console.log('Invalid code.',error);
         });
    }

  if (!confirm) {
    return (
        <>
        <TextInput value={phoneNumber} onChangeText={phoneNumber => setPhoneNumber(phoneNumber)} />
      <Button
        title="Phone Number Sign In"
        onPress={signInWithPhoneNumber}
      />
      <Text>{JSON.stringify(error)}</Text>
      </>
    );
  }

  return (
    <>
      <TextInput value={code} onChangeText={text => setCode(text)} />
      <Button title="Confirm Code" onPress={() => confirmCode()} />
    </>
  );
}
export default PhoneSignIn;