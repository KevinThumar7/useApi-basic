import React from "react";
import { use } from "react";

function User({ userResource }) {
  const userData = use(userResource);

  return (
    <div>
      <h2>Hello</h2>
      <ul>
        {userData.users.map((user) => {
          return <li key={user.id}>{user.firstName}</li>;
        })}
      </ul>
    </div>
  );
}

export default User;
