

const Button = ({handleClick,children,color="primary"}) => {
    const btnColors={
        primary:"bg-blue-500",
        success:"bg-green-500",
        cyan:"bg-cyan-500",
        danger:"bg-red-500",
        warning:"bg-yellow-500"
    };
    return (
        <button onClick={handleClick} className={`py-2 px-3 bg-blue-500 text-white rounded ${btnColors[color]}`}>
            Click Me
        </button>
    );
};

export default Button;