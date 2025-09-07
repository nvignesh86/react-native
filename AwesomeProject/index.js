/**
 * @format
 */

import {AppRegistry} from 'react-native';
import App from './App';
import MyFirstApp from './MyFirstApp';
import {name as appName} from './app.json';

AppRegistry.registerComponent(appName, () => MyFirstApp);
