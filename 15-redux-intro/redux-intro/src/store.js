// import { applyMiddleware, combineReducers, createStore } from "redux";
// import { accountReducer } from "./features/accountes/accountSlice";
// import { customerReducer } from "./features/customers/customerSlice";
// import { thunk } from "redux-thunk";
// import { composeWithDevTools } from "@redux-devtools/extension";

// const rootReducer = combineReducers({
//   account: accountReducer,
//   customer: customerReducer,
// });
// const store = createStore(
//   rootReducer,
//   composeWithDevTools(applyMiddleware(thunk)),
// );

import { configureStore } from "@reduxjs/toolkit";
import { accountReducer } from "./features/accountes/accountSlice";
import { customerReducer } from "./features/customers/customerSlice";

const store = configureStore({
  reducer: {
    account: accountReducer,
    customer: customerReducer,
  },
});
export default store;
