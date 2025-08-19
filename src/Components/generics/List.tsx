type ListProps = {
    items : string[]
    onClick : (value : string | number) => void
}

export const List = ({items, onClick} : ListProps) => {
    return (
        <div>
            <h2>List of Items:</h2>
            {items.map((item, index) => (
                <li key={index} onClick={() => onClick(item)}>
                    {item}
                </li>
            ))}
        </div>
    )
}