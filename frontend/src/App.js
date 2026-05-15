// // import logo from './logo.svg';
// // import './App.css';

// // function App() {
// //   return (
// //     <div className="App">
// //       <header className="App-header">
// //         <img src={logo} className="App-logo" alt="logo" />
// //         <p>
// //           Edit <code>src/App.js</code> and save to reload.
// //         </p>
// //         <a
// //           className="App-link"
// //           href="https://reactjs.org"
// //           target="_blank"
// //           rel="noopener noreferrer"
// //         >
// //           Learn React
// //         </a>
// //       </header>
// //     </div>
// //   );
// // }

// // export default App;



// import { useState } from "react";
// import axios from "axios";

// function App() {
//   const [message, setMessage] = useState("");
//   const [chat, setChat] = useState([]);

//   const sendMessage = async () => {
//     if (!message) return;

//     const newChat = [...chat, { user: message }];
//     setChat(newChat);

//     const res = await axios.post("http://127.0.0.1:8000/api/chat/", {
//       message: message,
//     });

//     setChat([...newChat, { bot: res.data.response }]);
//     setMessage("");
//   };

//   return (
//     <div style={{ padding: 20 }}>
//       <h2>AI Business Assistant</h2>

//       <div style={{ marginBottom: 20 }}>
//         {chat.map((msg, index) => (
//           <div key={index}>
//             {msg.user && <p><b>You:</b> {msg.user}</p>}
//             {msg.bot && <p><b>AI:</b> {msg.bot}</p>}
//           </div>
//         ))}
//       </div>

//       <input
//         value={message}
//         onChange={(e) => setMessage(e.target.value)}
//         placeholder="Type your message..."
//       />

//       <button onClick={sendMessage}>Send</button>
//     </div>
//   );
// }

// export default App;

import { useState } from "react";
import axios from "axios";

function App() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  const sendMessage = async () => {
    if (!message) return;

    const newChat = [...chat, { user: message }];
    setChat(newChat);

    const res = await axios.post("http://127.0.0.1:8000/api/chat/", {
      message: message,
    });

    setChat([...newChat, { bot: res.data.response }]);
    setMessage("");
  };

  return (
    <div style={{
      maxWidth: "600px",
      margin: "auto",
      padding: "20px",
      fontFamily: "Arial"
    }}>
      <h2 style={{ textAlign: "center" }}>🤖 AI Business Assistant</h2>

      <div style={{
        border: "1px solid #ccc",
        padding: "10px",
        height: "400px",
        overflowY: "scroll",
        marginBottom: "10px",
        borderRadius: "10px"
      }}>
        {chat.map((msg, index) => (
          <div key={index}>
            {msg.user && (
              <p style={{ textAlign: "right", color: "blue" }}>
                <b>You:</b> {msg.user}
              </p>
            )}
            {msg.bot && (
              <p style={{ textAlign: "left", color: "green" }}>
                <b>AI:</b> {msg.bot}
              </p>
            )}
          </div>
        ))}
      </div>

      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type your message..."
        style={{ width: "80%", padding: "10px" }}
      />

      <button
        onClick={sendMessage}
        style={{ padding: "10px", marginLeft: "10px" }}
      >
        Send
      </button>
    </div>
  );
}

export default App;