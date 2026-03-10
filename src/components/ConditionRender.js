import { useState } from "react"

const ConditionRender = () => {
    const [x] = useState(false)
  return (
    <div>
        <h1>Isso será exibido?</h1>
        { x && <p>Se x for verdadeiro, sim!</p> }
        { !x && <p>agora x é falso</p>}
    </div>
  )
}

export default ConditionRender