import React, {useEffect, useState} from 'react';
import {
  Container,
  Header,
  Content,
  Form,
  Item,
  Input,
  Label,
  Body,
  Title,
  Left,
  Right,
  Button,
  Text,
  Card,
  CardItem,
} from 'native-base';
import {GoogleSignin} from '@react-native-google-signin/google-signin';
import auth from '@react-native-firebase/auth';
import firebase from '@react-native-firebase/app';

firebase.initializeApp();
const Login = () => {
  // Handle user state changes
  function onAuthStateChanged(user) {
    console.log('user', user);
  }

  useEffect(() => {
    GoogleSignin.configure({
      webClientId:
        '138105630433-t9apj553902dehe37g7gcfpiqaa4h1ig.apps.googleusercontent.com',
    });
    //const subscriber = auth().onAuthStateChanged(onAuthStateChanged);
    //return subscriber; // unsubscribe on unmount
  }, []);

  const onGoogleButtonPress = async () => {
    try {
      console.log('google button inside');
      // Get the users ID token
      const {idToken} = await GoogleSignin.signIn();

      console.log('idToken => ', idToken);
      // Create a Google credential with the token
      const googleCredential = auth.GoogleAuthProvider.credential(idToken);

      console.log('googleCredential => ', googleCredential);
      // Sign-in the user with the credential
      let res = await auth().signInWithCredential(googleCredential);
      console.log('res', res);
    } catch (e) {
      console.log('exception -> ', e);
    }
  };

  const GoogleSignInBtn = () => {
    return (
      <Button
        rounded
        primary
        onPress={() => {
          console.log('on pressed');
          onGoogleButtonPress();
        }}>
        <Text>Google Sign-In</Text>
      </Button>
    );
  };

  return (
    <Container>
      <Header>
        <Body>
          <Title
            style={{
              width: '100%',
              textAlign: 'center',
            }}>
            Login
          </Title>
        </Body>
      </Header>
      <Content>
        <Container style={{display: 'flex', justifyContent: 'center'}}>
          <Card>
            <CardItem header>
              <Text>Login</Text>
            </CardItem>
            <CardItem>
              <Body>
                <Form style={{width: '100%'}}>
                  <Item stackedLabel>
                    <Label>Username</Label>
                    <Input />
                  </Item>
                  <Item stackedLabel>
                    <Label>Password</Label>
                    <Input />
                  </Item>
                </Form>
              </Body>
            </CardItem>
            <CardItem
              footer
              style={{display: 'flex', justifyContent: 'center'}}>
              <Left />
              <Body>
                <Button rounded primary>
                  <Text> Login </Text>
                </Button>
              </Body>
              <Right>
                <Button transparent>
                  <Text> Signup </Text>
                </Button>
              </Right>
            </CardItem>
          </Card>
        </Container>
      </Content>
      {GoogleSignInBtn()}
    </Container>
  );
};

export default Login;
