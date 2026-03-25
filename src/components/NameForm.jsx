import { useState } from 'react';

const NameForm = () => {
     const [name, setName] = useState('');   

    return (
        <div>
            <input type="text"
            placeholder='ingresa tu nombre'
            value={name}
            onChange={(event) =>setName(event.target.value)}
            />
            <p>Hola, {name || 'invitado'}</p>
        </div>
    )
}
export default NameForm;