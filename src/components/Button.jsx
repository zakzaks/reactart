export default function Button({
	label,
	invalid,
	onSignIn,
	children,
	...props
}) {
	return (
		<p>
			<label>{label}</label>
			<button
				className="px-4 py-2 font-semibold uppercase rounded text-stone-900 bg-green-500  hover:bg-green-600 hover:cursor-pointer md"
				onClick={onSignIn}
				{...props}
			>
				{children}
			</button>
		</p>
	);
}
