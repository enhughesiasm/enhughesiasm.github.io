import { EmojiThinkLeft, WarningHexagon } from 'iconoir-react';
import { useEffect, useState } from 'react';
import worries from '../../../data/worries.json';
import worryLevels from '../../../data/worry_levels.json';

const pick = (options: string[]) =>
	options[Math.floor(Math.random() * options.length)];

export const CurrentWorry = () => {
	const [level, setLevel] = useState<string | undefined>();
	const [worry, setWorry] = useState<string | undefined>();

	useEffect(() => {
		setLevel(pick(worryLevels));
		setWorry(pick(worries));
	}, []);

	return (
		<dl className="grid min-h-20 grid-cols-2 gap-3 rounded-lg bg-white/60 px-4 py-2">
			<div>
				<dt className="text-sm">Concern level</dt>
				<dd className="flex items-center gap-2 leading-tight font-bold">
					<EmojiThinkLeft className="shrink-0" /> {level}
				</dd>
			</div>
			<div>
				<dt className="text-sm">Cause</dt>
				<dd className="flex items-center gap-2 leading-tight font-bold">
					<WarningHexagon className="shrink-0" /> {worry}
				</dd>
			</div>
		</dl>
	);
};
