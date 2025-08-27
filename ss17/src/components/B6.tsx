import React, {useState} from 'react'

export default function B6() {
    const [Text, setText] = useState(0)
    return (
        <div>
            <textarea onChange={event => setText(event.target.value.length)} style={{
                width: '100%',
                height: '50px',
                border: '1px solid #333',
                borderRadius: '4px',
                padding: '8px',
                outline: 'none',
                backgroundColor: 'white',
                color: 'black',
            }}></textarea>
            <p>Số kí tự: {Text}</p>
        </div>
    )
}