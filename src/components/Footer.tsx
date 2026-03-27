const Footer = () => {
	const currentYear = new Date().getFullYear();
	return (
		<footer className="bg-gray-800 border-t border-gray-700 py-4">
			<div className="continer-app">
				<p className="text-sm text-gray-400 text-center">
					DevBills {currentYear} - Desenvolvido por{" "}
					<strong>Anderson Navarro</strong> com <strong>TypeScript</strong> &{" "}
					<strong>React</strong>
				</p>
			</div>
		</footer>
	);
};

export default Footer;
