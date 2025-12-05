import React, { useState } from 'react';

export default function Field() {

const [text, setText] = useState("");

const containerStyle = {

 maxWidth: 540,
 
 margin: "40px auto",

 padding: 20,

 background: "#ffffff",

 borderRadius: 16,

 boxShadow: "0 8px 24px rgba(0,0,0,0.08)",

 fontFamily: "Arial, Helvetica, sans-serif",

 textAlign: "center"
};

const inputStyle = {

width: "100%",

padding: "12px 14px",

fontSize: 16,

borderRadius: 10,

border: "1px solid #ddd",

outline: "none",

boxSizing: "border-box",

marginTop: 10

};

const outputStyle = {

marginTop: 16,

fontSize: 18,

color: "#111"

};
   

  const countStyle = {
    marginTop: 8,
    fontSize: 13,
    color: "#666"
  };

  return (
    <div style={containerStyle}>
      <label htmlFor="live-input" style={{ display: "block", fontWeight: "600", marginBottom: 8 }}>
        Type:
      </label>

      <input
        id="live-input"
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Name"
        style={inputStyle}
        aria-label="Live text input"
      />

      <p style={outputStyle}>
        You typed: <strong>{text}</strong>
      </p>

      <p style={countStyle}>Characters: {text.length}</p>
    </div>
  );
}
