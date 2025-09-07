import React from 'react';
import { Button } from 'react-native';
import {db} from './src/config';
import Firebase from "firebase";

const MyApp=()=>{

    addData=()=>{
        console.log("Add data");
        db.ref('/todos').push({
            done: false,
            todoItem: 'first data',
          });
    }

    getData=()=>{
        console.log("Get Data==>");
        db.ref('/todos').on('value', querySnapShot => {
            let data = querySnapShot.val() ? querySnapShot.val() : {};
            console.log("data",data);
          });
    }

    verifyPhone=()=>{
        console.log("verifyPhone==>");
        Firebase
        .auth()
        .signInWithPhoneNumber("+6596711446",null)
        .then(confirmResult => {
          console.log("Result",confirmResult);
        })
        .catch(error => {
          console.log(error);
        });
    }

    return (
        <>
        <Button onPress={addData} title={"Add"} />
        <Button onPress={getData} title={"View"}/>
        <Button onPress={verifyPhone} title={"Verify Phone"}/>
        </>
    )
}
export default MyApp;