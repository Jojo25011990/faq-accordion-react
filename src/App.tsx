import { useState } from "react";

// *** Types - One Item ***
type FAQItem = {
	id: number;
	question: string;
	answer: string;
};
// *** End of Types - One Item ***

// *** Data ***
const faqData: FAQItem[] = [
	{
		id: 1,
		question: "What is Frontend Mentor, and how will it help me?",
		answer: "Frontend Mentor offers realistic coding challenges to help developers improve their frontend coding skills with projects in HTML, CSS, and JavaScript. It's suitable for all levels and ideal for portfolio building.",
	},
	{
		id: 2,
		question: "Is Frontend Mentor free?",
		answer: "Yes, Frontend Mentor offers both free and premium coding challenges, with the free option providing access to a range of projects suitable for all skill levels.",
	},
	{
		id: 3,
		question: "Can I use Frontend Mentor projects in my portfolio?",
		answer: "Yes, you can use projects completed on Frontend Mentor in your portfolio. It's an excellent way to showcase your skills to potential employers!",
	},
	{
		id: 4,
		question: "How can I get help if I'm stuck on a challenge?",
		answer: "The best place to get help is inside Frontend Mentor's Discord community. There's a help channel where you can ask questions and seek support from other community members.",
	},
];
// *** End of Data ***

// *** Props ***
type FAQProps = {
	item: FAQItem;
};
// *** End of Props ***

// *** Accordion ***
const FAQ = ({ item }: FAQProps) => {
	const [isOpen, setIsOpen] = useState<boolean>(false);

	return (
		<div className="relative transition-colors duration-500">
			<h3 className="mb-6 text-base font-semibold text-primary transition-colors duration-300 hover:text-secondary max-[580px]:pr-20 max-[500px]:pr-0 max-[500px]:w-56.25">
				{item.question}
			</h3>

			<p
				className={`overflow-hidden text-tertiary leading-[150%] transition-[max-height,opacity] duration-400 ease-in-out ${
					isOpen ? "max-h-37.5 opacity-100" : "max-h-0 opacity-0"
				} max-[500px]:text-[14px]`}
			>
				{item.answer}
			</p>

			<button
				type="button"
				onClick={() => setIsOpen((prev) => !prev)}
				aria-expanded={isOpen}
				aria-label={isOpen ? "Close question" : "Open question"}
				className="absolute -top-2 right-0 size-7.5 cursor-pointer bg-transparent transition-transform duration-1000 max-[500px]:size-6"
			>
				<img
					src="./assets/images/icon-plus.svg"
					alt=""
					className={`absolute top-1.5 right-0 transition-opacity duration-200 ${
						isOpen ? "opacity-0" : "opacity-100"
					}`}
				/>

				<img
					src="./assets/images/icon-minus.svg"
					alt=""
					className={`absolute top-1.5 right-0 transition-opacity duration-200 ${
						isOpen ? "opacity-100" : "opacity-0"
					}`}
				/>
			</button>
		</div>
	);
};
// *** End of Accordion ***

// *** App ***
const App = () => {
	return (
		<main className="relative flex min-h-screen w-full items-center justify-center overflow-x-hidden bg-body-primary px-4 py-8">
			{/* Background Decoration */}
			<picture className="fixed top-0 left-1/2 z-1 h-80 w-full max-w-361 -translate-x-1/2">
				<source
					srcSet="./assets/images/background-pattern-mobile.svg"
					media="(max-width: 375px)"
				/>

				<img
					src="./assets/images/background-pattern-desktop.svg"
					alt=""
					className="h-full w-full object-cover"
				/>
			</picture>
			{/* End of Background Decoration */}

			{/* Accordion Container */}
			<section className="relative z-5 w-150 rounded-2xl bg-white p-10 shadow-[0_32px_56px_rgba(80,0,118,0.1)] max-[500px]:w-full max-[500px]:max-w-81.75 max-[500px]:p-6">
				{/* Accordion Heading */}
				<h1 className="mb-8 flex items-center gap-6 text-[56px] font-bold text-primary max-[500px]:mb-6 max-[500px]:text-[32px]">
					<img
						src="./assets/images/icon-star.svg"
						alt=""
						className="size-10 max-[500px]:size-6"
					/>
					{"faq".toUpperCase() + "s"}
					{/*  Btw, you can just write - FAQs 🤣 but the code above is my little pleasure 🤣 */}
				</h1>
				{/* End of Accordion Heading */}

				{/* Accordion Menu */}
				<div>
					{faqData.map((faqDataItem, index) => (
						<div key={faqDataItem.id}>
							<FAQ item={faqDataItem} />

							{/* Borders + spaces ( margins ) */}
							{index !== faqData.length - 1 && (
								<hr className="my-6 border-0 border-b border-body-primary max-[500px]:my-5" />
							)}
						</div>
					))}
				</div>
				{/* End of Accordion Menu */}
			</section>
			{/* End of Accordion Container */}
		</main>
	);
};
// *** End of App ***

export default App;
