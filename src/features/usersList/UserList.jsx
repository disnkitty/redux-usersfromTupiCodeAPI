import { useDispatch, useSelector } from 'react-redux';
import { fetchData, deleteUser } from './userListSlice';
import { selectUser } from '../userDetails/userDetailsSlice';

function UserList() {
  const users = useSelector((state) => state.usersData.users);
  const loading = useSelector((state) => state.usersData.loading);
  const error = useSelector((state) => state.usersData.error);

  const dispatch = useDispatch();

  return (
    <div className="user-list">
      <h2>User List</h2>

      <button onClick={() => dispatch(fetchData())} className="load-btn">
        Load Users
      </button>

      {error ? (
        <p>Error: {error}</p>
      ) : loading ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {users.map((user) => (
            <li key={user.id}>
              <span>
                {user.name} {user.email}
              </span>

              <div className="btn-group">
                <button
                  onClick={() => dispatch(selectUser(user.id))}
                  className="select-btn"
                >
                  Select
                </button>

                <button
                  onClick={() => dispatch(deleteUser(user.id))}
                  className="delete-btn"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default UserList;