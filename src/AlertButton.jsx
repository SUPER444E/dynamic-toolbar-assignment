const AlertButton = ({message,children}) => {
    const handleCLick = () => {
        alert(message);
    };
    return (
        <button onClick = {handleCLick}> {children} </button>
    );
        
}

export default AlertButton;