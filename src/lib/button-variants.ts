export const buttonBase =
	'inline-flex items-center rounded-full font-body no-underline transition-colors cursor-pointer';

export const buttonVariants = {
	primary: 'justify-center bg-ink text-paper hover:bg-accent px-6 py-3 text-base',
	secondary:
		'justify-center bg-transparent text-ink border border-ink hover:border-accent hover:text-accent px-6 py-3 text-base',
	chip: 'border-accent/40 bg-accent/15 text-paper hover:bg-accent/25 border px-4 py-2 text-sm',
	chipOutline:
		'border-ink/30 bg-transparent text-ink hover:border-accent hover:text-accent border px-4 py-2 text-sm',
} as const;

export type ButtonVariant = keyof typeof buttonVariants;

export function buttonClass(variant: ButtonVariant): string {
	return `${buttonBase} ${buttonVariants[variant]}`;
}
