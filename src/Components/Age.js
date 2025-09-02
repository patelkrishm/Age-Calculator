import React, { useState } from 'react'
import './Age.css'
export const Age = () => {
    const [birthdate, setBirthdate] = useState('');
    const [curdate, setCurdate] = useState('');
    const cal = () => {
        const bdate = new Date(birthdate);
        console.log(bdate)
        const cdate = new Date()
        console.log(cdate)

        let curdate=cdate.getFullYear()-bdate.getFullYear();
        setCurdate(curdate)
    }

    return (
        <>
            <div className="container">
                <h1>Age Calculator</h1>
                <div className='in'>Select your birth date:</div>
                <input type="date" value={birthdate} onChange={(e) => setBirthdate(e.target.value)} />

                <div className="output">
                    <button onClick={cal}>Calculate</button>
                    <div className='out'>Your Age is {curdate}</div>
                </div>
            </div>
        </>
    )
}
