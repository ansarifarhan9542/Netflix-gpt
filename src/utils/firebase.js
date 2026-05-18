// Import the functions you need from the SDKs you need

import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import { initializeApp } from "firebase/app";

import { getAnalytics } from "firebase/analytics";

// TODO: Add SDKs for Firebase products that you want to use

// https://firebase.google.com/docs/web/setup#available-libraries


// Your web app's Firebase configuration

// For Firebase JS SDK v7.20.0 and later, measurementId is optional

const firebaseConfig = {

  apiKey: "AIzaSyCvXizGrGx-fltYnLTNa-IHzuk60ZGI7Ec",

  authDomain: "netflixgpt-351c6.firebaseapp.com",

  projectId: "netflixgpt-351c6",

  storageBucket: "netflixgpt-351c6.firebasestorage.app",

  messagingSenderId: "101350334778",

  appId: "1:101350334778:web:8de22e0449606cea137003",

  measurementId: "G-7SZ5W0F69Q"

};


// Initialize Firebase

const app = initializeApp(firebaseConfig);

const analytics = getAnalytics(app);

export const auth = getAuth();