import { useState } from "react";

const ListRender = () => {
    const [list] = useState(["Mateus", "Pedro", "Josias", "Maria"]);

    const [users, setUsers] = useState([
        {id:1, name:"Danilo", age:30 },
        {id:2, name: "João", age: 20 },
        {id:3, name: "Ana", age: 25 },
    ]);

    const deleteRandom = () => {
        const randomNumber = Math.floor(Math.random() *3 )+1;

        setUsers((prevUsers) => {
            return prevUsers.filter((users) => randomNumber !== users.id)
        });
    };

  return (
    <div>
        <ul>
            {list.map((item)  => (
                <li>{item}</li>
            ))}
        </ul>

        <ul>
            {users.map((user) =>(
                <li key={user.id}>
                    {user.name} - {user.age}
                </li>
            ))}
        </ul>
                <button onClick={deleteRandom}>delete Random</button>
    </div>
  );
};

export default ListRender;