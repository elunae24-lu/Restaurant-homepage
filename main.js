/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/content.js"
/*!************************!*\
  !*** ./src/content.js ***!
  \************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ contentInfo)\n/* harmony export */ });\nfunction contentInfo() {\n  var content = document.getElementById(\"content\");\n  var contentWrapper = document.createElement(\"div\");\n  content.classList.add(\"info\");\n  contentWrapper.innerHTML = \"\\n\\n     <div class=\\\"header\\\">\\n      <h2>Contact and Enquires</h2>\\n       </div>\\n\\n       <div class=\\\"content-info\\\">\\n        <h3>Get in touch</h3>\\n        <p>We would love to hear from you! Whether you have questions about our menu, want to make a reservation, \\n        or just want to say hello, please don't hesitate to reach out. \\n        Our team is here to assist you and ensure your experience with Verde & Vino is exceptional from start to finish.</p>\\n        <p>Please use the below form to get in touch with us. Your satisfaction is our utmost pleasure :)!</p>\\n        </div>\\n\\n        <div class=\\\"content-container\\\">\\n         <div class=\\\"form\\\">\\n        <form onsubmit=\\\"event.preventDefault(); alert('Reservation Submitted!');\\\">\\n        <input type=\\\"text\\\" placeholder=\\\"Name\\\" required>\\n        <input type=\\\"email\\\" placeholder=\\\"Email Address\\\" required>\\n        <input type=\\\"tel\\\" placeholder=\\\"Phone Number\\\" required>\\n        <div class=\\\"form-date\\\">\\n        <input type=\\\"date\\\" required>\\n        <input type=\\\"time\\\" required>\\n        <input type=\\\"number\\\" required placeholder=\\\"Party Size\\\">\\n         </div>\\n         <textarea placeholder=\\\"Special Requests\\\" rows=\\\"10\\\"></textarea>\\n         <button type=\\\"submit\\\" class=\\\"form-btn\\\"> Make Reservation</button>\\n           \\n\";\n  content.appendChild(contentWrapper);\n}\n\n//# sourceURL=webpack://restaurant-homepage/./src/content.js?\n}");

/***/ },

/***/ "./src/home.js"
/*!*********************!*\
  !*** ./src/home.js ***!
  \*********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ loadHome)\n/* harmony export */ });\nfunction loadHome() {\n  var content = document.getElementById(\"content\");\n  var homeWrapper = document.createElement('div');\n  homeWrapper.classList.add('home-container');\n  var heading = document.createElement('h1');\n  heading.textContent = \"Welcome to Dionis BBQ\";\n  homeWrapper.appendChild(heading);\n  var image = document.createElement('img');\n  image.src = '';\n  image.alt = '';\n  image.style.width = '100%';\n  homeWrapper.appendChild(image);\n  var des = document.createElement('p');\n  des.textContent = \"We serve the finest food\";\n  homeWrapper.appendChild(des);\n  content.appendChild(homeWrapper);\n}\n\n//# sourceURL=webpack://restaurant-homepage/./src/home.js?\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _home_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./home.js */ \"./src/home.js\");\n/* harmony import */ var _menu_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./menu.js */ \"./src/menu.js\");\n/* harmony import */ var _content_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./content.js */ \"./src/content.js\");\n\n\n\nvar homeBtn = document.querySelector('#home');\nvar menuBtn = document.querySelector('#menu');\nvar contactBtn = document.querySelector('#contect-info');\nvar content = document.querySelector('#content');\nvar clearContent = function clearContent() {\n  content.innerHTML = '';\n};\nhomeBtn.addEventListener('click', function () {\n  clearContent();\n  (0,_home_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"])();\n});\nmenuBtn.addEventListener('click', function () {\n  clearContent();\n  (0,_menu_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"])();\n});\ncontactBtn.addEventListener('click', function () {\n  clearContent();\n  (0,_content_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])();\n});\n(0,_home_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"])();\n\n//# sourceURL=webpack://restaurant-homepage/./src/index.js?\n}");

/***/ },

/***/ "./src/menu.js"
/*!*********************!*\
  !*** ./src/menu.js ***!
  \*********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ menuList)\n/* harmony export */ });\nfunction menuList() {\n  var menu = document.getElementById(\"content\");\n  var menuWrapper = document.createElement(\"div\");\n  menuWrapper.classList.add('menu-container');\n  menuWrapper.innerHTML = \"\\n <div class=\\\"container\\\">\\n  \\n <div class=\\\"menu-header\\\">\\n  <h2 class=\\\"menutitle\\\">Our Menu</h2>\\n  </div>\\n\\n  <div class=\\\"layout\\\">\\n   <div class=\\\"list-side\\\">\\n    <div class= \\\"menu-list\\\">\\n      <h4 class=\\\"food-name\\\">Chime</h4>\\n       <p class=\\\"item-desc\\\">Dominican street food sandwich, \\n       featuring a seasoned burger patty (beef, pork, or chicken) \\n       served on a toasted water bun (pan de agua) with shredded cabbage, \\n       sliced tomatoes, red onions, and a special pink sauce made of mayo, ketchup,</p>\\n       <p class=\\\"item-price\\\">$15.00</p>\\n       </div>\\n\\n         <div class= \\\"menu-list\\\">\\n      <h4 class=\\\"food-name\\\">Pechuga a la plancha</h4>\\n       <p class=\\\"item-desc\\\">A tender, thinly pounded chicken breast seasoned with garlic and citrus, \\n       grilled to perfection on a hot flat-top grill with two side rice and bean</p>\\n       <p class=\\\"item-price\\\">$20.00</p>\\n       </div>\\n        </div>\\n       \\n           <div class=\\\"featured-side\\\">\\n            <div class=\\\"cate-title\\\">\\n             <h3 class=\\\"tag-name\\\">Signature</h3>\\n              </div>\\n             <img src=\\\"{}\\\" alt=\\\"a picture of chime sandwich\\\" class=\\\"featured-img\\\" />\\n              </div>\\n               </div>\\n\\n\\n \\n \\n \\n \\n </div>\\n \";\n  menu.appendChild(menuWrapper);\n}\n\n//# sourceURL=webpack://restaurant-homepage/./src/menu.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;