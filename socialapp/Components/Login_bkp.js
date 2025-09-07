import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

const Login = () => {
  return (
    <View style={stlyes.container}>
      <Text>Login</Text>
    </View>
  );
};

const stlyes = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
export default Login;
