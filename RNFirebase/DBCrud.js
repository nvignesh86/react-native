import React, { Component } from 'react';
import { Button } from 'react-native';

import database from '@react-native-firebase/database';


const DBCrud = () =>{

    addData=()=>{
        console.log("Add data");
        database().ref('/todos').push({
            done: false,
            todoItem: 'first data',
          });
    }

    getData=()=>{
        console.log("Get Data==>");
        database()
            .ref('/todos')
            .once('value')
            .then(snapshot => {
                console.log('User data: ', snapshot.val());
            });
    }

    return (
        <>
        <Button onPress={addData} title={"Add"} />
        <Button onPress={getData} title={"View"}/>
        </>
    );
}
export default DBCrud;