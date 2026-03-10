import { useState} from 'react';
const ManageData = () => {
    let sameData = 10;
    console.log(sameData);
    const [number, setNumber] = useState(50);
    console.log(number);
  return (
    <div>
        <div>
            <p>valo: {sameData}</p>
            <button onClick={() => (sameData = 15)}>Mudar o valor</button>
        </div>

        <div>
            <p>Valor: {number}</p>
            <button onClick={() => setNumber(25)}>Mudar o estado</button>
        </div>

    </div>
  );
};

export default ManageData;