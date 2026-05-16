const initialState = {
  selectedUserId: null,
};

export function userDetailsReducer(state = initialState, action) {
  switch (action.type) {
    case 'userDetails/selectUser':
      return { ...state, selectedUserId: action.payload };
    case 'userDetails/resetSelection':
      return { ...state, selectedUserId: null };
    default:
      return state;
  }
}

export function selectUser(id) {
  return { type: 'userDetails/selectUser', payload: id };
}
export function resetSelection(id) {
  return {
    type: 'userDetails/resetSelection',
    payload: null,
  };
}
