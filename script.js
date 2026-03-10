body {
    background-color: #f0f8ff;
    font-family: 'Arial', sans-serif;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    margin: 0;
    overflow: hidden;
}

.container {
    text-align: center;
}

h1 {
    color: #ff4500;
}

.chicken-container {
    width: 100%;
    position: relative;
    height: 150px;
    margin-bottom: 20px;
}

.chicken {
    width: 100px;
    position: absolute;
    bottom: 0;
    /* এনিমেশন সেটআপ */
    animation: walk 5s linear infinite;
}

@keyframes walk {
    0% { left: -150px; transform: scaleX(1); }
    45% { left: 100%; transform: scaleX(1); }
    50% { left: 100%; transform: scaleX(-1); }
    95% { left: -150px; transform: scaleX(-1); }
    100% { left: -150px; transform: scaleX(1); }
}

#wish-box {
    background: white;
    padding: 20px;
    border-radius: 15px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.1);
    min-height: 60px;
    margin-bottom: 20px;
}

button {
    padding: 10px 20px;
    font-size: 16px;
    background-color: #4caf50;
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    transition: 0.3s;
}

button:hover {
    background-color: #45a049;
}