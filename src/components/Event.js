const Event = () => {
    const cliqueEvent = (e) => {
        console.log("Ativou o Evento");
    };
    const renderSomething = (x) =>{
        if (x) {
            return <h1>Rederizado com sucesso!!</h1>;
        } else {
            return <h1>Também posso renderizar isso</h1>;
        }
    };


    return(
        <div>
            <div>
            <button onClick={cliqueEvent}>Clique aqui</button>
            </div>
            
            {renderSomething(true)}
            {renderSomething(false)}
               
        </div>


    );
};
export default Event;