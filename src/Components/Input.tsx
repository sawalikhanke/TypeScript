type InputString = {
    value :string
    handleChange : (event : React.ChangeEvent<HTMLInputElement>) => void
}

export const Input = ({value, handleChange}: InputString) => {
    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        console.log(event)
    }
    return(
        <input type='text' value = {value} onChange={handleChange}/>
    )
}