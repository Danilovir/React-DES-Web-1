import './App.css';
import FirstComponent from './components/FirstComponent';
import TemplateExpression from './components/TemplateExpressions';
import MyComponent from './components/MyComponent';
import Event from './components/Event';
import Homem from './assets/h-aranha.png';
function App() {
  return (
    <div className="App">
      <h1>Teste Primeiro</h1>
      <FirstComponent />
      <TemplateExpression />
      <MyComponent />
      <Event />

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
