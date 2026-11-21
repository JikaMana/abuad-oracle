import { n as __exportAll } from "../_runtime.mjs";
import { c as registerVersion, o as getApps, s as initializeApp } from "./@firebase/app+[...].mjs";
import { a as onAuthStateChanged, c as signInWithPopup, i as getAuth, l as signOut, n as browserLocalPersistence, o as setPersistence, r as createUserWithEmailAndPassword, s as signInWithEmailAndPassword, t as GoogleAuthProvider } from "./firebase__auth.mjs";
// node_modules/firebase/app/dist/index.mjs
var dist_exports$1 = /* @__PURE__ */ __exportAll({
	getApps: () => getApps,
	initializeApp: () => initializeApp
});
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
registerVersion("firebase", "13.3.0", "app");
// node_modules/firebase/auth/dist/index.mjs
var dist_exports = /* @__PURE__ */ __exportAll({
	GoogleAuthProvider: () => GoogleAuthProvider,
	browserLocalPersistence: () => browserLocalPersistence,
	createUserWithEmailAndPassword: () => createUserWithEmailAndPassword,
	getAuth: () => getAuth,
	onAuthStateChanged: () => onAuthStateChanged,
	setPersistence: () => setPersistence,
	signInWithEmailAndPassword: () => signInWithEmailAndPassword,
	signInWithPopup: () => signInWithPopup,
	signOut: () => signOut
});
export { dist_exports$1 as n, dist_exports as t };
