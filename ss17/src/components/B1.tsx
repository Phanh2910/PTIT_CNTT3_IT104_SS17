import React from 'react'

export default function B1() {
    const [name, setName] = React.useState<string>("Nguyễn Văn A")
    return (
        <h2>Họ và tên: {name}</h2>
    )
}