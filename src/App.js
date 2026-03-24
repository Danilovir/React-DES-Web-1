import './App.css';
import FirstComponent from './components/FirstComponent';
import TemplateExpression from './components/TemplateExpressions';
import MyComponent from './components/MyComponent';
import Event from './components/Event';
import Homem from './assets/h-aranha.png';
import ManageData from './components/ManageData';
import ListRender from './components/ListRender';
import ConditionRender from './components/ConditionRender';
import ShowUserName from './components/ShowUserName';
import { useState } from 'react';
import CarDetails from './components/CarDetails';
function App() {

  // dado dinamico
  const name = "Joaquim";

  // variação com use State
  const [userName] = useState("Danilo");

  const cars = [
    { id: 1, brand:"Ferrari", color:"Amarela", km: 0},
    { id: 2, brand:"KIA",  color:"Branco", km: 34568},
    { id: 3, brand:"Renault",color:"Vermelha", km: 234},
   
  ];

  return (
    <div className="App">
      <h1>Teste Primeiro</h1>
    
    
      <FirstComponent />
      <TemplateExpression />
      <MyComponent />
      <Event />
      <ManageData/>
      <ListRender/>
      <ConditionRender/>
      {/*Exemplo com valores diretos 
      <ShowUserName name="Maria"/>
      */}

      {/*Exemplo com valores variados 
        <ShowUserName  name={name}/> 
        */}

        {/*Valores com state*}
        <ShowUserName name={userName}/>
      */}
      <ShowUserName />

      {/*Destructuring */}
        <CarDetails brand="BMW" km={25000} color="Azul"/>
        <CarDetails brand="Chevrolet" km={55000} color="Branco"/>
      
      {/*Loop de Array de objetos */}
      {cars.map((car) =>(
        <CarDetails 
          key={car.id}
          brand={car.brand}                
          color={car.color}
          km={car.km}
         
          
        />
      ))}
    

      {/*Imagem em public*/}
      <div>
        <img src="/Mario.png" alt='Mario' />
      </div>

      {/*Imagem na pasta assets */}

      <div>
        <img src={Homem} alt='Homem-Aranha' />
      </div>
    </div>
  );
}

export default App;
