
import { useEffect, useState } from 'react'


const UseEffectComponent = () => {
  return (
    <div>
        {/*Sintaxe básica: 
        useEffect(() => {
  //Nooso código do efeito aqui
}, [dependencias]);
*/}

 {/*Executar uma vez (ao montar o componente) 
useEffect(() => {
  console.log("Executou uma vez");
}, []);
*/}

{/* Executar quando algo muda:
useEffect(() => {
  console.log("Valor mudou");
}, [valor]);
 
 */}

{/*Executar sempre que renderizar:
useEffect(() => {
  console.log("Renderizou");
});  
obs: Sem array → roda em toda renderização.
*/}

{/*Limpeza (cleanup): 
useEffect(() => {
  const timer = setInterval(() => {
    console.log("Rodando...");
  }, 1000);

  return () => {
    clearInterval(timer);
  };
}, []); 
obs: O return é executado quando o componente é desmontado.
*/}
    </div>
  )
}

export default UseEffectComponent