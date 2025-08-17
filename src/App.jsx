import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
{
  /* import from another file */
}
// import Todo from "./Todo.jsx";
import Actor from "./Actor.jsx";
import Singer from "./Singer.jsx";
import Team from "./team.jsx";
import Users from "./Users.jsx";
import Friends from "./Friends.jsx";

function App() {
  const [count, setCount] = useState(0);
  const actors = ["shakib khan", "rubel", "jaya ahsan", "jahid hasan", "Manna"];

  const singers = [
    {
      name: "Ariana Grande",
      age: 28,
    },
    {
      name: "Pritom",
      age: 24,
    },
  ];
  function handleclick() {
    alert("button clicked");
  }
  return (
    <>
      <h1>Vite + React</h1>

      <Friends></Friends>

      <Users></Users>

      <Team></Team>

      <button onClick={handleclick}>Click Me</button>

      <Actor name="Leonardo DiCaprio"></Actor>
      {actors.map((actor) => (
        <Actor name={actor}></Actor>
      ))}

      {singers.map((singer) => (
        <Singer singer={singer}></Singer>
      ))}

      {/* <Person></Person>
      <Student></Student>
      <Mxn></Mxn>

      <Device name="laptop"></Device>
      <Device name="Mobile"></Device>
      <Device name="watch"></Device>
      <Device name="tablet"></Device>
      {/* import from another file */}
      {/* <Todo Task="Learn React" isDone={true}></Todo>
      <Todo Task="Learn JSX" isDone={true}></Todo>
      <Todo Task="Learn core concept react" isDone={false}></Todo> */}
    </>
  );
}

function Person() {
  const person = {
    name: "shakib",
    age: 25,
    country: "Bangladesh",
  };
  // style 1 use className

  return (
    <>
      <h3 className="person">
        This is a {person.name}, his age {person.age}, he is form{" "}
        {person.country}
      </h3>
    </>
  );
}
function Student() {
  const student = {
    name: "John",
    age: 20,
    major: "Computer Science",
  };
  const studentstyle = {
    margin: "20px",
    padding: "20px",
    border: "1px solid red",
    borderRadius: "10px",
  };
  // style 2 use object name
  return (
    <>
      <h3 style={studentstyle}>
        This is a {student.name}, his age {student.age}, he is studying{" "}
        {student.major}
      </h3>
    </>
  );
}
function Mxn() {
  // style 3 use inline style
  return (
    <div
      style={{
        border: "1px solid blue",
        borderRadius: "10px",
        padding: "20px",
        margin: "20px",
      }}
    >
      <h1>My name is Mxn</h1>
      <p>I am a software engineer</p>
    </div>
  );
}

function Device(props) {
  return <h2>this device is {props.name}</h2>;
}

export default App;
