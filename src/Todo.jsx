// export default function Todo({ Task }) {
//   return <li>Task: {Task}</li>;
// }

// conditional rendering option 1

// export default function Todo({ Task, isDone }) {
//   if (isDone === true) {
//     return <li>Good job : {Task}</li>;
//   }
//   return <li>Work on: {Task}</li>;
// }

// Condisional rendaring option 2

// export default function Todo({ Task, isDone }) {
//   if (isDone === true) {
//     return <li>Good job : {Task}</li>;
//   } else return <li>Work on: {Task}</li>;
// }

// conditional rendaring option 3 = ternary oparetior
// export default function Todo({ Task, isDone }) {
//   return (
//     <li>
//       {isDone ? "Good job" : "Work on"}: {Task}
//     </li>
//   );
// }
// conditional rendaring option 4 = &&
// export default function Todo({ Task, isDone }) {
//   return (
//     <li>
//       {Task} {isDone && ": Done"}
//     </li>
//   );
// }
// conditional rendaring option 5 = ||
// export default function Todo({ Task, isDone }) {
//   return (
//     <li>
//       {Task} {isDone || ": Do It"}
//     </li>
//   );
// }
