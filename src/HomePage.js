import React, { useState } from 'react';
import axios from 'axios';

const HomePage = () => {
  const [email, setEmail] = useState('eve.holt@reqres.in');
  const [password, setPassword] = useState('cityslicka');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post('https://reqres.in/api/login', 
        {
          email,
          password
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'x-api-key': 'reqres_e45c8cd7eef04637bb1659e71b3e3d92'
          }
        }
      );

      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
        alert('Успешно! Токен сохранен: ' + response.data.token);
      }
      
    } catch (error) {
      console.error('Ошибка:');
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <input
            type="password"
            placeholder="Пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit">
          Войти
        </button>
      </form>
    </div>
  );
};

export default HomePage;