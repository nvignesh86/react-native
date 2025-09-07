import Firebase from "firebase";

const firebaseConfig ={
    apiKey: "AIzaSyAJBODoKa-EUILtGeViwhliDtg5WTvhJsY",
    authDomain: "test-cdcf6.firebaseapp.com",
    databaseURL: "https://test-cdcf6.firebaseio.com",
    projectId: "test-cdcf6",
    storageBucket: "test-cdcf6.appspot.com",
    messagingSenderId: "998660487061",
    appId: "1:998660487061:web:7acee1c8240ae74c23e89c",
    measurementId: "G-3SH7CBNKC3"
  };

  const app = Firebase.initializeApp(firebaseConfig);
export const db = app.database();