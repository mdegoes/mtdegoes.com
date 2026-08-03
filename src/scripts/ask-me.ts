interface AskMeQA {
	question: string;
	answer: string;
}

const CHIP_CLASS =
	'border-accent/40 bg-accent/15 text-paper hover:bg-accent/25 font-body inline-flex items-center rounded-full border px-4 py-2 text-sm transition-colors';
const INITIAL_COUNT = 5;
const TYPE_INTERVAL_MS = 18;

const dataEl = document.getElementById('ask-me-data');
const chipsEl = document.getElementById('ask-me-chips');
const logEl = document.getElementById('ask-me-log');

if (dataEl && chipsEl && logEl) {
	const chips: HTMLElement = chipsEl;
	const log: HTMLElement = logEl;
	const questions: AskMeQA[] = JSON.parse(dataEl.textContent ?? '[]');
	const reserve = questions.slice(INITIAL_COUNT);
	const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	function typeText(target: HTMLElement, text: string) {
		if (prefersReducedMotion) {
			target.textContent = text;
			return;
		}
		let i = 0;
		const interval = setInterval(() => {
			i++;
			target.textContent = text.slice(0, i);
			if (i >= text.length) clearInterval(interval);
		}, TYPE_INTERVAL_MS);
	}

	function createChip(index: number, question: string): HTMLButtonElement {
		const chip = document.createElement('button');
		chip.type = 'button';
		chip.dataset.questionChip = '';
		chip.dataset.questionIndex = String(index);
		chip.className = CHIP_CLASS;
		chip.textContent = question;
		return chip;
	}

	function askQuestion(index: number) {
		const qa = questions[index];
		if (!qa) return;

		const turn = document.createElement('div');
		turn.className = 'flex flex-col gap-2';

		const questionEl = document.createElement('p');
		questionEl.className = 'font-body text-accent text-sm font-medium';
		questionEl.textContent = qa.question;

		const answerEl = document.createElement('p');
		answerEl.className = 'font-body text-paper text-lg';

		turn.append(questionEl, answerEl);
		log.append(turn);
		typeText(answerEl, qa.answer);

		chips.querySelector(`[data-question-index="${index}"]`)?.remove();

		const next = reserve.shift();
		if (next) {
			chips.append(createChip(questions.indexOf(next), next.question));
		}
	}

	chips.addEventListener('click', (event) => {
		const chip = (event.target as HTMLElement).closest<HTMLButtonElement>('[data-question-chip]');
		if (!chip) return;
		askQuestion(Number(chip.dataset.questionIndex));
	});
}
