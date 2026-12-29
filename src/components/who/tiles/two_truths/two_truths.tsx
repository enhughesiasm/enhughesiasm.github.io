import { useEffect, useState } from 'react';
import { truths } from '../../../../data/truths/truths';
import lies from '../../../../data/truths/lies.json';
import { Refresh } from 'iconoir-react';

const choose = <T,>(arr: T[], number: number) => {
	const ret: T[] = [];

	while (number > 0) {
		const candidate = arr[Math.floor(Math.random() * arr.length)];
		if (!ret.includes(candidate)) {
			ret.push(candidate);
			number--;
		}
	}

	return ret;
};

const getSelectedTruths = () => {
	const selectedTruths = choose(truths, 2);
	const selectedLie = choose(lies, 1) as string[];

	return selectedTruths
		.map((t) => {
			return { truth: true, text: t, clicked: false };
		})
		.concat(
			selectedLie.map((l) => {
				return { truth: false, text: l, clicked: false };
			}),
		)
		.sort(() => Math.random() - 0.5);
};

export const TwoTruths = () => {
	const [selected, setSelected] = useState<
		ReturnType<typeof getSelectedTruths>
	>([]);

	// random, so can't be part of the prerendered page
	useEffect(() => {
		setSelected(getSelectedTruths());
	}, []);

	const reveal = (text: string) =>
		setSelected((current) =>
			current.map((item) =>
				item.text === text ? { ...item, clicked: true } : item,
			),
		);

	return (
		<div className="mt-3">
			<ul className="min-h-52 space-y-1">
				{selected.map((item, i) => (
					<li key={`truths-item-${i}`}>
						<button
							type="button"
							className={`w-full cursor-pointer rounded-lg px-3 py-2 text-left font-serif font-bold hover:bg-white/60 ${
								item.clicked
									? item.truth
										? 'text-green-700'
										: 'text-red-700 line-through'
									: ''
							}`}
							onClick={() => reveal(item.text)}
						>
							{item.text}
							{item.clicked && (
								<span className="sr-only">
									{item.truth ? ' (true)' : ' (a lie)'}
								</span>
							)}
						</button>
					</li>
				))}
			</ul>
			<button
				type="button"
				className="button-link mt-4 cursor-pointer"
				onClick={() => setSelected(getSelectedTruths())}
			>
				<Refresh className="mr-2 inline" /> more truths
			</button>
		</div>
	);
};
