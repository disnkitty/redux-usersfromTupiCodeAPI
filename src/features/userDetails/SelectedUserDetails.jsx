import { useDispatch, useSelector } from 'react-redux';
import { resetSelection } from './userDetailsSlice';




function SelectedUserDetails() {

const dispatch = useDispatch()

  const userId = useSelector((state) => state.userDetail.selectedUserId);
  const users = useSelector((state) => state.usersData.users);
  const neededUser = users.find((user) => user.id === userId);
  return (
    <>
      {!neededUser ? (
        <p>No user selected</p>
      ) : (
        <div className="selected-user-details">
          <h2>Selected User</h2>
          <p>
            <strong> Name: {neededUser && neededUser.name}</strong>
          </p>
          <p>
            <strong> Email: {neededUser && neededUser.email} </strong>
          </p>

          <button onClick={()=>dispatch(resetSelection(neededUser.id))} className="clear-btn">Clear Selection</button>
        </div>
      )}
    </>
  );
}

export default SelectedUserDetails;
