const initialState = {
  loading: false,
  users: [],
  error: null,
};

function userListReducer(state = initialState, action) {
  switch (action.type) {
    case 'startFetchData':
      return { ...state, loading: true };
    case 'fetchSuccess':
      return { ...state, loading: false, users: action.payload };
    case 'fetchError':
      return { ...state, loading: false, error: action.payload };

    case 'userList/addUser':
      return { ...state, users: [...state.users, action.payload] };
    case 'userList/deleteUser':
      return {
        ...state,
        users: [...state.users.filter((user) => user.id !== action.payload)],
      };
    default: {
      return state;
    }
  }
}

export function fetchData() {
  return async function (dispatch) {
    try {
      dispatch({ type: 'startFetchData' });
      const res = await fetch('https://jsonplaceholder.typicode.com/users');
      if (!res.ok) {
        throw new Error('Failed fetch data');
      }
      const data = await res.json()
      dispatch ({type: "fetchSuccess", payload: data})
    } catch (error) {
      dispatch({ type: 'fetchError', payload: error.message });
    }
  };
}

export function addUser(user) {
  return { type: 'userList/addUser', payload: user };
}

export function deleteUser(userId) {
  return { type: 'userList/deleteUser', payload: userId };
}

export default userListReducer;
