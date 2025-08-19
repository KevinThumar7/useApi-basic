import { Suspense } from "react";
import User from "./User";
import { use } from "react";

const fetchData = () =>
  fetch("https://dummyjson.com/users").then((res) => res.json());
const userResource = fetchData();

function App() {
  return (
    <>
      <h1>User Data</h1>
      <Suspense fallback={<h2>Loading...</h2>}>
        <User userResource={userResource} />
        <br />
        <br />
        <UserId />
      </Suspense>
    </>
  );
}

export default App;

const UserId = () => {
  const userId = use(userResource);
  console.log(userId.users);
  return (
    <>
      <h1>User Age</h1>
      <ul>
        {userId.users.map((user) => {
          return <li key={user.id}>{user.age}</li>;
        })}
      </ul>
    </>
  );
};
