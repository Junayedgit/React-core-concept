export default function Singer({ singer }) {
  return (
    <div>
      <h1>Singer Name:{singer.name}</h1>
      <p>Age: {singer.age} </p>
    </div>
  );
}
