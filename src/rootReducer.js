import { combineReducers } from "redux";
import userListReducer from "./features/usersList/userListSlice";
import { userDetailsReducer } from "./features/userDetails/userDetailsSlice";

const rootReducer = combineReducers({
    usersData: userListReducer,
    userDetail: userDetailsReducer
})

export default rootReducer