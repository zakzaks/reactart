export default function Input({ label, invalid, ...props }) {
	let labelClasses = "block mb-2 text-xs font-bold tracking-wide uppercase ";
	let inputClasses =
		"w-full px-3 py-2 leading-tight text-gray-700 border rounded shadow ";

	if (invalid) {
		labelClasses += " text-red-500";
		inputClasses += " border-red-500 bg-red-300";
	} else {
		labelClasses += " text-gray-300";
		inputClasses += " border-gray-400 bg-gray-200";
	}

	return (
		<p>
			<label className={labelClasses}>{label}</label>
			<input className={inputClasses} {...props} />
		</p>
	);
}
