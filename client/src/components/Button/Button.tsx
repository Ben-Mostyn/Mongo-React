type ButtonType = {
	text: string;
	onClick: React.MouseEventHandler<HTMLButtonElement>;
	className?: string;
	type?: "button" | "submit" | "reset";
};

const Button = ({ text, onClick, className, type = "button" }: ButtonType) => {
	return (
		<button className={className} type={type} onClick={onClick}>
			{text}
		</button>
	);
};

export default Button;
