import { useState } from 'react';
const ToggoleButton = () => {
   const [isActive, setIsActive] = useState(false);

    return (
        <div className='ToggoleButton'>
            <button onClick={() => setIsActive(!isActive)}>
                {isActive ? 'Activo' : 'Inactivo'}
            </button>
        </div>
    )
}
export default ToggoleButton;