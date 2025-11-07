/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(() => {
var exports = {};
exports.id = "pages/_app";
exports.ids = ["pages/_app"];
exports.modules = {

/***/ "./lib/i18n.js":
/*!*********************!*\
  !*** ./lib/i18n.js ***!
  \*********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   getLanguage: () => (/* binding */ getLanguage),\n/* harmony export */   setLanguage: () => (/* binding */ setLanguage),\n/* harmony export */   t: () => (/* binding */ t)\n/* harmony export */ });\n/* harmony import */ var _i18n_en_json__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../i18n/en.json */ \"./i18n/en.json\");\n/* harmony import */ var _i18n_ne_json__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../i18n/ne.json */ \"./i18n/ne.json\");\n\n\nconst translations = {\n    en: _i18n_en_json__WEBPACK_IMPORTED_MODULE_0__,\n    ne: _i18n_ne_json__WEBPACK_IMPORTED_MODULE_1__\n};\nlet currentLanguage = \"en\";\nconst setLanguage = (lang)=>{\n    if (translations[lang]) {\n        currentLanguage = lang;\n        if (false) {}\n    }\n};\nconst getLanguage = ()=>{\n    if (false) {}\n    return currentLanguage;\n};\nconst t = (key, params = {})=>{\n    const keys = key.split(\".\");\n    let value = translations[currentLanguage];\n    for (const k of keys){\n        if (value && value[k]) {\n            value = value[k];\n        } else {\n            return key;\n        }\n    }\n    if (typeof value !== \"string\") {\n        return key;\n    }\n    // Simple parameter replacement\n    return value.replace(/\\{\\{(\\w+)\\}\\}/g, (match, param)=>{\n        return params[param] || match;\n    });\n};\n// Initialize language on load\nif (false) {}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9saWIvaTE4bi5qcyIsIm1hcHBpbmdzIjoiOzs7Ozs7OztBQUFpQztBQUNBO0FBRWpDLE1BQU1FLGVBQWU7SUFDbkJGLEVBQUVBLDRDQUFBQTtJQUNGQyxFQUFFQSw0Q0FBQUE7QUFDSjtBQUVBLElBQUlFLGtCQUFrQjtBQUVmLE1BQU1DLGNBQWMsQ0FBQ0M7SUFDMUIsSUFBSUgsWUFBWSxDQUFDRyxLQUFLLEVBQUU7UUFDdEJGLGtCQUFrQkU7UUFDbEIsSUFBSSxLQUFrQixFQUFhLEVBUWxDO0lBQ0g7QUFDRixFQUFFO0FBRUssTUFBTU0sY0FBYztJQUN6QixJQUFJLEtBQWtCLEVBQWEsRUFLbEM7SUFDRCxPQUFPUjtBQUNULEVBQUU7QUFFSyxNQUFNVyxJQUFJLENBQUNDLEtBQUtDLFNBQVMsQ0FBQyxDQUFDO0lBQ2hDLE1BQU1DLE9BQU9GLElBQUlHLEtBQUssQ0FBQztJQUN2QixJQUFJQyxRQUFRakIsWUFBWSxDQUFDQyxnQkFBZ0I7SUFFekMsS0FBSyxNQUFNaUIsS0FBS0gsS0FBTTtRQUNwQixJQUFJRSxTQUFTQSxLQUFLLENBQUNDLEVBQUUsRUFBRTtZQUNyQkQsUUFBUUEsS0FBSyxDQUFDQyxFQUFFO1FBQ2xCLE9BQU87WUFDTCxPQUFPTDtRQUNUO0lBQ0Y7SUFFQSxJQUFJLE9BQU9JLFVBQVUsVUFBVTtRQUM3QixPQUFPSjtJQUNUO0lBRUEsK0JBQStCO0lBQy9CLE9BQU9JLE1BQU1FLE9BQU8sQ0FBQyxrQkFBa0IsQ0FBQ0MsT0FBT0M7UUFDN0MsT0FBT1AsTUFBTSxDQUFDTyxNQUFNLElBQUlEO0lBQzFCO0FBQ0YsRUFBRTtBQUVGLDhCQUE4QjtBQUM5QixJQUFJLEtBQWtCLEVBQWEsRUFHbEMiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9uZXBhbC1lY29tLWZyb250ZW5kLy4vbGliL2kxOG4uanM/NmFmOSJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgZW4gZnJvbSAnLi4vaTE4bi9lbi5qc29uJztcbmltcG9ydCBuZSBmcm9tICcuLi9pMThuL25lLmpzb24nO1xuXG5jb25zdCB0cmFuc2xhdGlvbnMgPSB7XG4gIGVuLFxuICBuZSxcbn07XG5cbmxldCBjdXJyZW50TGFuZ3VhZ2UgPSAnZW4nO1xuXG5leHBvcnQgY29uc3Qgc2V0TGFuZ3VhZ2UgPSAobGFuZykgPT4ge1xuICBpZiAodHJhbnNsYXRpb25zW2xhbmddKSB7XG4gICAgY3VycmVudExhbmd1YWdlID0gbGFuZztcbiAgICBpZiAodHlwZW9mIHdpbmRvdyAhPT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgIGxvY2FsU3RvcmFnZS5zZXRJdGVtKCdsYW5ndWFnZScsIGxhbmcpO1xuICAgICAgZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LmxhbmcgPSBsYW5nO1xuICAgICAgaWYgKGxhbmcgPT09ICduZScpIHtcbiAgICAgICAgZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LmRpciA9ICdsdHInO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LmRpciA9ICdsdHInO1xuICAgICAgfVxuICAgIH1cbiAgfVxufTtcblxuZXhwb3J0IGNvbnN0IGdldExhbmd1YWdlID0gKCkgPT4ge1xuICBpZiAodHlwZW9mIHdpbmRvdyAhPT0gJ3VuZGVmaW5lZCcpIHtcbiAgICBjb25zdCBzYXZlZCA9IGxvY2FsU3RvcmFnZS5nZXRJdGVtKCdsYW5ndWFnZScpO1xuICAgIGlmIChzYXZlZCAmJiB0cmFuc2xhdGlvbnNbc2F2ZWRdKSB7XG4gICAgICBjdXJyZW50TGFuZ3VhZ2UgPSBzYXZlZDtcbiAgICB9XG4gIH1cbiAgcmV0dXJuIGN1cnJlbnRMYW5ndWFnZTtcbn07XG5cbmV4cG9ydCBjb25zdCB0ID0gKGtleSwgcGFyYW1zID0ge30pID0+IHtcbiAgY29uc3Qga2V5cyA9IGtleS5zcGxpdCgnLicpO1xuICBsZXQgdmFsdWUgPSB0cmFuc2xhdGlvbnNbY3VycmVudExhbmd1YWdlXTtcblxuICBmb3IgKGNvbnN0IGsgb2Yga2V5cykge1xuICAgIGlmICh2YWx1ZSAmJiB2YWx1ZVtrXSkge1xuICAgICAgdmFsdWUgPSB2YWx1ZVtrXTtcbiAgICB9IGVsc2Uge1xuICAgICAgcmV0dXJuIGtleTtcbiAgICB9XG4gIH1cblxuICBpZiAodHlwZW9mIHZhbHVlICE9PSAnc3RyaW5nJykge1xuICAgIHJldHVybiBrZXk7XG4gIH1cblxuICAvLyBTaW1wbGUgcGFyYW1ldGVyIHJlcGxhY2VtZW50XG4gIHJldHVybiB2YWx1ZS5yZXBsYWNlKC9cXHtcXHsoXFx3KylcXH1cXH0vZywgKG1hdGNoLCBwYXJhbSkgPT4ge1xuICAgIHJldHVybiBwYXJhbXNbcGFyYW1dIHx8IG1hdGNoO1xuICB9KTtcbn07XG5cbi8vIEluaXRpYWxpemUgbGFuZ3VhZ2Ugb24gbG9hZFxuaWYgKHR5cGVvZiB3aW5kb3cgIT09ICd1bmRlZmluZWQnKSB7XG4gIGdldExhbmd1YWdlKCk7XG4gIHNldExhbmd1YWdlKGN1cnJlbnRMYW5ndWFnZSk7XG59XG5cbiJdLCJuYW1lcyI6WyJlbiIsIm5lIiwidHJhbnNsYXRpb25zIiwiY3VycmVudExhbmd1YWdlIiwic2V0TGFuZ3VhZ2UiLCJsYW5nIiwibG9jYWxTdG9yYWdlIiwic2V0SXRlbSIsImRvY3VtZW50IiwiZG9jdW1lbnRFbGVtZW50IiwiZGlyIiwiZ2V0TGFuZ3VhZ2UiLCJzYXZlZCIsImdldEl0ZW0iLCJ0Iiwia2V5IiwicGFyYW1zIiwia2V5cyIsInNwbGl0IiwidmFsdWUiLCJrIiwicmVwbGFjZSIsIm1hdGNoIiwicGFyYW0iXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./lib/i18n.js\n");

/***/ }),

/***/ "./lib/store.js":
/*!**********************!*\
  !*** ./lib/store.js ***!
  \**********************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {\n__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var zustand__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! zustand */ \"zustand\");\n/* harmony import */ var zustand_middleware__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! zustand/middleware */ \"zustand/middleware\");\nvar __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([zustand__WEBPACK_IMPORTED_MODULE_0__, zustand_middleware__WEBPACK_IMPORTED_MODULE_1__]);\n([zustand__WEBPACK_IMPORTED_MODULE_0__, zustand_middleware__WEBPACK_IMPORTED_MODULE_1__] = __webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);\n\n\nconst useStore = (0,zustand__WEBPACK_IMPORTED_MODULE_0__.create)((0,zustand_middleware__WEBPACK_IMPORTED_MODULE_1__.persist)((set)=>({\n        user: null,\n        cart: [],\n        wishlist: [],\n        darkMode: false,\n        language: \"en\",\n        setUser: (user)=>set({\n                user\n            }),\n        setCart: (cart)=>set({\n                cart\n            }),\n        setWishlist: (wishlist)=>set({\n                wishlist\n            }),\n        toggleDarkMode: ()=>set((state)=>{\n                if (typeof document !== \"undefined\") {\n                    document.documentElement.classList.toggle(\"dark\");\n                }\n                return {\n                    darkMode: !state.darkMode\n                };\n            }),\n        setLanguage: (language)=>set({\n                language\n            }),\n        clearUser: ()=>set({\n                user: null,\n                cart: [],\n                wishlist: []\n            })\n    }), {\n    name: \"nepal-ecom-storage\"\n}));\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (useStore);\n\n__webpack_async_result__();\n} catch(e) { __webpack_async_result__(e); } });//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9saWIvc3RvcmUuanMiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7O0FBQWlDO0FBQ1k7QUFFN0MsTUFBTUUsV0FBV0YsK0NBQU1BLENBQ3JCQywyREFBT0EsQ0FDTCxDQUFDRSxNQUFTO1FBQ1JDLE1BQU07UUFDTkMsTUFBTSxFQUFFO1FBQ1JDLFVBQVUsRUFBRTtRQUNaQyxVQUFVO1FBQ1ZDLFVBQVU7UUFDVkMsU0FBUyxDQUFDTCxPQUFTRCxJQUFJO2dCQUFFQztZQUFLO1FBQzlCTSxTQUFTLENBQUNMLE9BQVNGLElBQUk7Z0JBQUVFO1lBQUs7UUFDOUJNLGFBQWEsQ0FBQ0wsV0FBYUgsSUFBSTtnQkFBRUc7WUFBUztRQUMxQ00sZ0JBQWdCLElBQU1ULElBQUksQ0FBQ1U7Z0JBQ3pCLElBQUksT0FBT0MsYUFBYSxhQUFhO29CQUNuQ0EsU0FBU0MsZUFBZSxDQUFDQyxTQUFTLENBQUNDLE1BQU0sQ0FBQztnQkFDNUM7Z0JBQ0EsT0FBTztvQkFBRVYsVUFBVSxDQUFDTSxNQUFNTixRQUFRO2dCQUFDO1lBQ3JDO1FBQ0FXLGFBQWEsQ0FBQ1YsV0FBYUwsSUFBSTtnQkFBRUs7WUFBUztRQUMxQ1csV0FBVyxJQUFNaEIsSUFBSTtnQkFBRUMsTUFBTTtnQkFBTUMsTUFBTSxFQUFFO2dCQUFFQyxVQUFVLEVBQUU7WUFBQztJQUM1RCxJQUNBO0lBQ0VjLE1BQU07QUFDUjtBQUlKLGlFQUFlbEIsUUFBUUEsRUFBQyIsInNvdXJjZXMiOlsid2VicGFjazovL25lcGFsLWVjb20tZnJvbnRlbmQvLi9saWIvc3RvcmUuanM/MDRhZCJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBjcmVhdGUgfSBmcm9tICd6dXN0YW5kJztcbmltcG9ydCB7IHBlcnNpc3QgfSBmcm9tICd6dXN0YW5kL21pZGRsZXdhcmUnO1xuXG5jb25zdCB1c2VTdG9yZSA9IGNyZWF0ZShcbiAgcGVyc2lzdChcbiAgICAoc2V0KSA9PiAoe1xuICAgICAgdXNlcjogbnVsbCxcbiAgICAgIGNhcnQ6IFtdLFxuICAgICAgd2lzaGxpc3Q6IFtdLFxuICAgICAgZGFya01vZGU6IGZhbHNlLFxuICAgICAgbGFuZ3VhZ2U6ICdlbicsXG4gICAgICBzZXRVc2VyOiAodXNlcikgPT4gc2V0KHsgdXNlciB9KSxcbiAgICAgIHNldENhcnQ6IChjYXJ0KSA9PiBzZXQoeyBjYXJ0IH0pLFxuICAgICAgc2V0V2lzaGxpc3Q6ICh3aXNobGlzdCkgPT4gc2V0KHsgd2lzaGxpc3QgfSksXG4gICAgICB0b2dnbGVEYXJrTW9kZTogKCkgPT4gc2V0KChzdGF0ZSkgPT4ge1xuICAgICAgICBpZiAodHlwZW9mIGRvY3VtZW50ICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgICAgIGRvY3VtZW50LmRvY3VtZW50RWxlbWVudC5jbGFzc0xpc3QudG9nZ2xlKCdkYXJrJyk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHsgZGFya01vZGU6ICFzdGF0ZS5kYXJrTW9kZSB9O1xuICAgICAgfSksXG4gICAgICBzZXRMYW5ndWFnZTogKGxhbmd1YWdlKSA9PiBzZXQoeyBsYW5ndWFnZSB9KSxcbiAgICAgIGNsZWFyVXNlcjogKCkgPT4gc2V0KHsgdXNlcjogbnVsbCwgY2FydDogW10sIHdpc2hsaXN0OiBbXSB9KSxcbiAgICB9KSxcbiAgICB7XG4gICAgICBuYW1lOiAnbmVwYWwtZWNvbS1zdG9yYWdlJyxcbiAgICB9XG4gIClcbik7XG5cbmV4cG9ydCBkZWZhdWx0IHVzZVN0b3JlO1xuXG4iXSwibmFtZXMiOlsiY3JlYXRlIiwicGVyc2lzdCIsInVzZVN0b3JlIiwic2V0IiwidXNlciIsImNhcnQiLCJ3aXNobGlzdCIsImRhcmtNb2RlIiwibGFuZ3VhZ2UiLCJzZXRVc2VyIiwic2V0Q2FydCIsInNldFdpc2hsaXN0IiwidG9nZ2xlRGFya01vZGUiLCJzdGF0ZSIsImRvY3VtZW50IiwiZG9jdW1lbnRFbGVtZW50IiwiY2xhc3NMaXN0IiwidG9nZ2xlIiwic2V0TGFuZ3VhZ2UiLCJjbGVhclVzZXIiLCJuYW1lIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./lib/store.js\n");

/***/ }),

/***/ "./pages/_app.js":
/*!***********************!*\
  !*** ./pages/_app.js ***!
  \***********************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {\n__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-dev-runtime */ \"react/jsx-dev-runtime\");\n/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _styles_globals_css__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../styles/globals.css */ \"./styles/globals.css\");\n/* harmony import */ var _styles_globals_css__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_styles_globals_css__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react */ \"react\");\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _lib_store__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../lib/store */ \"./lib/store.js\");\n/* harmony import */ var _lib_i18n__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../lib/i18n */ \"./lib/i18n.js\");\n/* harmony import */ var react_hot_toast__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react-hot-toast */ \"react-hot-toast\");\nvar __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_lib_store__WEBPACK_IMPORTED_MODULE_3__, react_hot_toast__WEBPACK_IMPORTED_MODULE_5__]);\n([_lib_store__WEBPACK_IMPORTED_MODULE_3__, react_hot_toast__WEBPACK_IMPORTED_MODULE_5__] = __webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);\n\n\n\n\n\n\nfunction MyApp({ Component, pageProps }) {\n    const { darkMode, language, toggleDarkMode, setLanguage: setStoreLanguage } = (0,_lib_store__WEBPACK_IMPORTED_MODULE_3__[\"default\"])();\n    (0,react__WEBPACK_IMPORTED_MODULE_2__.useEffect)(()=>{\n        // Initialize dark mode\n        const savedDarkMode = localStorage.getItem(\"darkMode\") === \"true\";\n        if (savedDarkMode && !document.documentElement.classList.contains(\"dark\")) {\n            document.documentElement.classList.add(\"dark\");\n        }\n        // Initialize language\n        const savedLang = (0,_lib_i18n__WEBPACK_IMPORTED_MODULE_4__.getLanguage)();\n        setStoreLanguage(savedLang);\n        (0,_lib_i18n__WEBPACK_IMPORTED_MODULE_4__.setLanguage)(savedLang);\n    }, []);\n    (0,react__WEBPACK_IMPORTED_MODULE_2__.useEffect)(()=>{\n        if (darkMode) {\n            document.documentElement.classList.add(\"dark\");\n        } else {\n            document.documentElement.classList.remove(\"dark\");\n        }\n        localStorage.setItem(\"darkMode\", darkMode);\n    }, [\n        darkMode\n    ]);\n    return /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment, {\n        children: [\n            /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(Component, {\n                ...pageProps\n            }, void 0, false, {\n                fileName: \"/home/cupid/Downloads/website/frontend/pages/_app.js\",\n                lineNumber: 34,\n                columnNumber: 7\n            }, this),\n            /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(react_hot_toast__WEBPACK_IMPORTED_MODULE_5__.Toaster, {\n                position: \"top-right\"\n            }, void 0, false, {\n                fileName: \"/home/cupid/Downloads/website/frontend/pages/_app.js\",\n                lineNumber: 35,\n                columnNumber: 7\n            }, this)\n        ]\n    }, void 0, true);\n}\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (MyApp);\n\n__webpack_async_result__();\n} catch(e) { __webpack_async_result__(e); } });//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9wYWdlcy9fYXBwLmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQStCO0FBQ0c7QUFDRTtBQUNtQjtBQUNiO0FBRTFDLFNBQVNLLE1BQU0sRUFBRUMsU0FBUyxFQUFFQyxTQUFTLEVBQUU7SUFDckMsTUFBTSxFQUFFQyxRQUFRLEVBQUVDLFFBQVEsRUFBRUMsY0FBYyxFQUFFUCxhQUFhUSxnQkFBZ0IsRUFBRSxHQUFHVixzREFBUUE7SUFFdEZELGdEQUFTQSxDQUFDO1FBQ1IsdUJBQXVCO1FBQ3ZCLE1BQU1ZLGdCQUFnQkMsYUFBYUMsT0FBTyxDQUFDLGdCQUFnQjtRQUMzRCxJQUFJRixpQkFBaUIsQ0FBQ0csU0FBU0MsZUFBZSxDQUFDQyxTQUFTLENBQUNDLFFBQVEsQ0FBQyxTQUFTO1lBQ3pFSCxTQUFTQyxlQUFlLENBQUNDLFNBQVMsQ0FBQ0UsR0FBRyxDQUFDO1FBQ3pDO1FBRUEsc0JBQXNCO1FBQ3RCLE1BQU1DLFlBQVlsQixzREFBV0E7UUFDN0JTLGlCQUFpQlM7UUFDakJqQixzREFBV0EsQ0FBQ2lCO0lBQ2QsR0FBRyxFQUFFO0lBRUxwQixnREFBU0EsQ0FBQztRQUNSLElBQUlRLFVBQVU7WUFDWk8sU0FBU0MsZUFBZSxDQUFDQyxTQUFTLENBQUNFLEdBQUcsQ0FBQztRQUN6QyxPQUFPO1lBQ0xKLFNBQVNDLGVBQWUsQ0FBQ0MsU0FBUyxDQUFDSSxNQUFNLENBQUM7UUFDNUM7UUFDQVIsYUFBYVMsT0FBTyxDQUFDLFlBQVlkO0lBQ25DLEdBQUc7UUFBQ0E7S0FBUztJQUViLHFCQUNFOzswQkFDRSw4REFBQ0Y7Z0JBQVcsR0FBR0MsU0FBUzs7Ozs7OzBCQUN4Qiw4REFBQ0gsb0RBQU9BO2dCQUFDbUIsVUFBUzs7Ozs7Ozs7QUFHeEI7QUFFQSxpRUFBZWxCLEtBQUtBLEVBQUMiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9uZXBhbC1lY29tLWZyb250ZW5kLy4vcGFnZXMvX2FwcC5qcz9lMGFkIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCAnLi4vc3R5bGVzL2dsb2JhbHMuY3NzJztcbmltcG9ydCB7IHVzZUVmZmVjdCB9IGZyb20gJ3JlYWN0JztcbmltcG9ydCB1c2VTdG9yZSBmcm9tICcuLi9saWIvc3RvcmUnO1xuaW1wb3J0IHsgZ2V0TGFuZ3VhZ2UsIHNldExhbmd1YWdlIH0gZnJvbSAnLi4vbGliL2kxOG4nO1xuaW1wb3J0IHsgVG9hc3RlciB9IGZyb20gJ3JlYWN0LWhvdC10b2FzdCc7XG5cbmZ1bmN0aW9uIE15QXBwKHsgQ29tcG9uZW50LCBwYWdlUHJvcHMgfSkge1xuICBjb25zdCB7IGRhcmtNb2RlLCBsYW5ndWFnZSwgdG9nZ2xlRGFya01vZGUsIHNldExhbmd1YWdlOiBzZXRTdG9yZUxhbmd1YWdlIH0gPSB1c2VTdG9yZSgpO1xuXG4gIHVzZUVmZmVjdCgoKSA9PiB7XG4gICAgLy8gSW5pdGlhbGl6ZSBkYXJrIG1vZGVcbiAgICBjb25zdCBzYXZlZERhcmtNb2RlID0gbG9jYWxTdG9yYWdlLmdldEl0ZW0oJ2RhcmtNb2RlJykgPT09ICd0cnVlJztcbiAgICBpZiAoc2F2ZWREYXJrTW9kZSAmJiAhZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LmNsYXNzTGlzdC5jb250YWlucygnZGFyaycpKSB7XG4gICAgICBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQuY2xhc3NMaXN0LmFkZCgnZGFyaycpO1xuICAgIH1cblxuICAgIC8vIEluaXRpYWxpemUgbGFuZ3VhZ2VcbiAgICBjb25zdCBzYXZlZExhbmcgPSBnZXRMYW5ndWFnZSgpO1xuICAgIHNldFN0b3JlTGFuZ3VhZ2Uoc2F2ZWRMYW5nKTtcbiAgICBzZXRMYW5ndWFnZShzYXZlZExhbmcpO1xuICB9LCBbXSk7XG5cbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICBpZiAoZGFya01vZGUpIHtcbiAgICAgIGRvY3VtZW50LmRvY3VtZW50RWxlbWVudC5jbGFzc0xpc3QuYWRkKCdkYXJrJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGRvY3VtZW50LmRvY3VtZW50RWxlbWVudC5jbGFzc0xpc3QucmVtb3ZlKCdkYXJrJyk7XG4gICAgfVxuICAgIGxvY2FsU3RvcmFnZS5zZXRJdGVtKCdkYXJrTW9kZScsIGRhcmtNb2RlKTtcbiAgfSwgW2RhcmtNb2RlXSk7XG5cbiAgcmV0dXJuIChcbiAgICA8PlxuICAgICAgPENvbXBvbmVudCB7Li4ucGFnZVByb3BzfSAvPlxuICAgICAgPFRvYXN0ZXIgcG9zaXRpb249XCJ0b3AtcmlnaHRcIiAvPlxuICAgIDwvPlxuICApO1xufVxuXG5leHBvcnQgZGVmYXVsdCBNeUFwcDtcblxuIl0sIm5hbWVzIjpbInVzZUVmZmVjdCIsInVzZVN0b3JlIiwiZ2V0TGFuZ3VhZ2UiLCJzZXRMYW5ndWFnZSIsIlRvYXN0ZXIiLCJNeUFwcCIsIkNvbXBvbmVudCIsInBhZ2VQcm9wcyIsImRhcmtNb2RlIiwibGFuZ3VhZ2UiLCJ0b2dnbGVEYXJrTW9kZSIsInNldFN0b3JlTGFuZ3VhZ2UiLCJzYXZlZERhcmtNb2RlIiwibG9jYWxTdG9yYWdlIiwiZ2V0SXRlbSIsImRvY3VtZW50IiwiZG9jdW1lbnRFbGVtZW50IiwiY2xhc3NMaXN0IiwiY29udGFpbnMiLCJhZGQiLCJzYXZlZExhbmciLCJyZW1vdmUiLCJzZXRJdGVtIiwicG9zaXRpb24iXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./pages/_app.js\n");

/***/ }),

/***/ "./styles/globals.css":
/*!****************************!*\
  !*** ./styles/globals.css ***!
  \****************************/
/***/ (() => {



/***/ }),

/***/ "react":
/*!************************!*\
  !*** external "react" ***!
  \************************/
/***/ ((module) => {

"use strict";
module.exports = require("react");

/***/ }),

/***/ "react/jsx-dev-runtime":
/*!****************************************!*\
  !*** external "react/jsx-dev-runtime" ***!
  \****************************************/
/***/ ((module) => {

"use strict";
module.exports = require("react/jsx-dev-runtime");

/***/ }),

/***/ "react-hot-toast":
/*!**********************************!*\
  !*** external "react-hot-toast" ***!
  \**********************************/
/***/ ((module) => {

"use strict";
module.exports = import("react-hot-toast");;

/***/ }),

/***/ "zustand":
/*!**************************!*\
  !*** external "zustand" ***!
  \**************************/
/***/ ((module) => {

"use strict";
module.exports = import("zustand");;

/***/ }),

/***/ "zustand/middleware":
/*!*************************************!*\
  !*** external "zustand/middleware" ***!
  \*************************************/
/***/ ((module) => {

"use strict";
module.exports = import("zustand/middleware");;

/***/ }),

/***/ "./i18n/en.json":
/*!**********************!*\
  !*** ./i18n/en.json ***!
  \**********************/
/***/ ((module) => {

"use strict";
module.exports = /*#__PURE__*/JSON.parse('{"nav":{"home":"Home","products":"Products","cart":"Cart","profile":"Profile","login":"Login","logout":"Logout","register":"Register","admin":"Admin"},"home":{"title":"Welcome to NepalECom","subtitle":"Your trusted online shopping destination in Nepal","shopNow":"Shop Now","featuredProducts":"Featured Products","categories":"Categories"},"products":{"title":"All Products","category":"Category","price":"Price","addToCart":"Add to Cart","addToWishlist":"Add to Wishlist","removeFromWishlist":"Remove from Wishlist","stock":"In Stock","outOfStock":"Out of Stock","rating":"Rating","reviews":"Reviews"},"cart":{"title":"Shopping Cart","empty":"Your cart is empty","total":"Total","checkout":"Checkout","remove":"Remove","quantity":"Quantity"},"checkout":{"title":"Checkout","shippingInfo":"Shipping Information","paymentMethod":"Payment Method","orderSummary":"Order Summary","placeOrder":"Place Order","selectPayment":"Select Payment Method","esewa":"Esewa"},"auth":{"loginTitle":"Login","registerTitle":"Register","email":"Email","password":"Password","name":"Name","phone":"Phone","address":"Address","submit":"Submit","alreadyHaveAccount":"Already have an account?","dontHaveAccount":"Don\'t have an account?","forgotPassword":"Forgot Password?"},"profile":{"title":"My Profile","edit":"Edit Profile","orders":"My Orders","wishlist":"My Wishlist","update":"Update Profile"},"orders":{"title":"My Orders","orderId":"Order ID","date":"Date","status":"Status","total":"Total","view":"View Details","pending":"Pending","processing":"Processing","delivered":"Delivered","cancelled":"Cancelled"},"admin":{"dashboard":"Dashboard","products":"Products","orders":"Orders","users":"Users","analytics":"Analytics","addProduct":"Add Product","editProduct":"Edit Product","deleteProduct":"Delete Product","totalSales":"Total Sales","totalOrders":"Total Orders","totalProducts":"Total Products","totalUsers":"Total Users"}}');

/***/ }),

/***/ "./i18n/ne.json":
/*!**********************!*\
  !*** ./i18n/ne.json ***!
  \**********************/
/***/ ((module) => {

"use strict";
module.exports = /*#__PURE__*/JSON.parse('{"nav":{"home":"घर","products":"उत्पादनहरू","cart":"कार्ट","profile":"प्रोफाइल","login":"लगइन","logout":"लगआउट","register":"दर्ता","admin":"एडमिन"},"home":{"title":"नेपालईकममा स्वागत छ","subtitle":"नेपालमा आपको भरोसेमन्द अनलाइन खरिद गन्तव्य","shopNow":"अहिले खरिद गर्नुहोस्","featuredProducts":"विशेष उत्पादनहरू","categories":"श्रेणीहरू"},"products":{"title":"सबै उत्पादनहरू","category":"श्रेणी","price":"मूल्य","addToCart":"कार्टमा थप्नुहोस्","addToWishlist":"इच्छा सूचीमा थप्नुहोस्","removeFromWishlist":"इच्छा सूचीबाट हटाउनुहोस्","stock":"स्टकमा छ","outOfStock":"स्टक बाहिर","rating":"रेटिङ","reviews":"समीक्षाहरू"},"cart":{"title":"खरिद कार्ट","empty":"तपाईंको कार्ट खाली छ","total":"जम्मा","checkout":"चेकआउट","remove":"हटाउनुहोस्","quantity":"मात्रा"},"checkout":{"title":"चेकआउट","shippingInfo":"ढुवानी जानकारी","paymentMethod":"भुक्तानी विधि","orderSummary":"अर्डर सारांश","placeOrder":"अर्डर गर्नुहोस्","selectPayment":"भुक्तानी विधि छनोट गर्नुहोस्","esewa":"ईसेवा"},"auth":{"loginTitle":"लगइन","registerTitle":"दर्ता","email":"इमेल","password":"पासवर्ड","name":"नाम","phone":"फोन","address":"ठेगाना","submit":"पेश गर्नुहोस्","alreadyHaveAccount":"पहिले नै खाता छ?","dontHaveAccount":"खाता छैन?","forgotPassword":"पासवर्ड बिर्सनुभयो?"},"profile":{"title":"मेरो प्रोफाइल","edit":"प्रोफाइल सम्पादन गर्नुहोस्","orders":"मेरा अर्डरहरू","wishlist":"मेरो इच्छा सूची","update":"प्रोफाइल अपडेट गर्नुहोस्"},"orders":{"title":"मेरा अर्डरहरू","orderId":"अर्डर आइडी","date":"मिति","status":"स्थिति","total":"जम्मा","view":"विवरण हेर्नुहोस्","pending":"बाँकी","processing":"प्रक्रियामा","delivered":"डेलिभर गरियो","cancelled":"रद्द गरियो"},"admin":{"dashboard":"ड्यासबोर्ड","products":"उत्पादनहरू","orders":"अर्डरहरू","users":"प्रयोगकर्ताहरू","analytics":"विश्लेषण","addProduct":"उत्पादन थप्नुहोस्","editProduct":"उत्पादन सम्पादन गर्नुहोस्","deleteProduct":"उत्पादन मेटाउनुहोस्","totalSales":"जम्मा बिक्री","totalOrders":"जम्मा अर्डरहरू","totalProducts":"जम्मा उत्पादनहरू","totalUsers":"जम्मा प्रयोगकर्ताहरू"}}');

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = (__webpack_exec__("./pages/_app.js"));
module.exports = __webpack_exports__;

})();