import React from 'react';
import './App.css'; // Підключення стилів (пункт д)
import Recipe from './Recipe';


function App() {
    return (
        <div className="app-container">
            <h1>Hello, World!</h1>
            <Recipe />
        </div>
    );
}

export default App;