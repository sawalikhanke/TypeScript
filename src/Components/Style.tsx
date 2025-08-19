type StyelProps = {
    style : React.CSSProperties
}

export const Style = (props: StyelProps) => {
    return(
        <div style={props.style}>
            Text Goes Here!
        </div>
    )
}