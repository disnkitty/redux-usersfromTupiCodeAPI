import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addUser } from './userListSlice';

function AddUserForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const dispatch = useDispatch();


  function handleSubmit(e) {
    e.preventDefault();
      const newUser = { id: Date.now(), name, email };
    dispatch(addUser(newUser));
    setName('');
    setEmail('');
  }

  return (
    <form className="add-user-form">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        type="text"
        placeholder="Name"
      />
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        type="email"
        placeholder="Email"
      />
      <button onClick={handleSubmit} type="submit">
        Add User
      </button>
    </form>
  );
}

export default AddUserForm;
