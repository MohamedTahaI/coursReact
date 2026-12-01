import { useState } from 'react';
import ButtonYellow from '../../ui/ButtonYellow';
import { useDispatch } from 'react-redux';
import { updateUserName } from './userSlice';
import { useNavigate } from 'react-router-dom';

function CreateUser() {
  const [username, setUsername] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  function handleSubmit(e) {  
    e.preventDefault();
    
    if(!username) return;
    dispatch(updateUserName(username));
    navigate("/menu")
  }

  return (
    <form onSubmit={handleSubmit}>
      <p className="text-sm font-medium text-stone-700 md:text-base">
        👋 Welcome! Please start by telling us your name:
      </p>

      <input
        type="text"
        placeholder="Your full name"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className="w-72 h-10 input my-6 "
        />

      {username !== '' && (
        <div>
          <ButtonYellow type="primary" >
            Start ordering
          </ButtonYellow>
        </div>
      )}
    </form>
  );
}

export default CreateUser;
