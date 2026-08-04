export type PortfolioCategory = 'project' | 'resource';

export interface PortfolioItem {
	slug: string;
	category: PortfolioCategory;
	title: string;
	company: string;
	story: string;
	image: string;
	alt: string;
}

export const portfolioItems: PortfolioItem[] = [
	{
		slug: 'peek-lord-of-the-tours',
		category: 'project',
		title: 'Lord of the Tours',
		company: 'Peek',
		story:
			"A whimsical demo storefront my team built to showcase Peek's end-to-end booking and checkout experience, from browsing tours to a confirmed ticket.",
		image: '/images/portfolio/peek-lord-of-the-tours.webp',
		alt: 'A Tolkien-themed demo tour-booking site with a full checkout flow, showing tour listings, a payment screen, and a booking confirmation.',
	},
	{
		slug: 'peek-pro-timeslots',
		category: 'project',
		title: 'Timeslot & Mobile Booking Manager',
		company: 'Peek',
		story:
			'The Peek Pro dashboard operators use to track availability across timeslots and manage bookings on the go.',
		image: '/images/portfolio/peek-pro-timeslots.webp',
		alt: 'A Peek Pro timeslot list showing sold and available counts, alongside a mobile booking-detail panel with a QR code and manifest.',
	},
	{
		slug: 'peek-pro-schedule-week',
		category: 'project',
		title: 'Rental Schedule & Calendar',
		company: 'Peek',
		story:
			'A week-at-a-glance scheduling view that helps tour and activity operators plan staffing and inventory.',
		image: '/images/portfolio/peek-pro-schedule-week.webp',
		alt: 'A Peek Pro weekly rental schedule calendar alongside a desktop manage-calendar grid of named activities.',
	},
	{
		slug: 'peek-pro-day-schedule',
		category: 'project',
		title: 'Day-View Schedule & Resources',
		company: 'Peek',
		story:
			'Detailed day-view scheduling for equipment and guides, down to individual kayaks and life vests.',
		image: '/images/portfolio/peek-pro-day-schedule.webp',
		alt: 'A Peek Pro day-view rental schedule and a resources calendar tracking boats, kayaks, and life vests.',
	},
	{
		slug: 'peek-pro-resources-calendar',
		category: 'project',
		title: 'Resources Calendar',
		company: 'Peek',
		story:
			"A resource-tracking calendar that gives operators visibility into what's booked, and what's still available.",
		image: '/images/portfolio/peek-pro-resources-calendar.webp',
		alt: 'A Peek Pro resources calendar in week view alongside a rental schedule in month view.',
	},
	{
		slug: 'peek-analytics-summary',
		category: 'project',
		title: 'Analytics Summary Dashboard',
		company: 'Peek',
		story:
			'A daily snapshot of bookings, tickets, and recent activity operators check first thing in the morning.',
		image: '/images/portfolio/peek-analytics-summary.webp',
		alt: 'A Peek analytics dashboard showing booking and ticket counters, a timeslot list, and recent bookings.',
	},
	{
		slug: 'peek-copilot-magic-marketer',
		category: 'project',
		title: 'Peek Copilot & Magic Marketer',
		company: 'Peek',
		story:
			'AI-assisted marketing and business tools I helped bring to the platform — from blog posts to smart scheduling recommendations.',
		image: '/images/portfolio/peek-copilot-magic-marketer.webp',
		alt: 'Peek Copilot and Magic Marketer AI feature panels, including a generated blog post and business recommendations.',
	},
	{
		slug: 'peek-insights-reviews',
		category: 'project',
		title: 'Insights & Reviews',
		company: 'Peek',
		story:
			'AI-summarized customer feedback that surfaces themes across thousands of reviews, so operators know what to fix first.',
		image: '/images/portfolio/peek-insights-reviews.webp',
		alt: 'A Peek Insights & Reviews dashboard showing top themes from customer reviews and AI-generated recommendations.',
	},
	{
		slug: 'peek-refund-flow',
		category: 'project',
		title: 'Issue a Refund',
		company: 'Peek',
		story: 'A cleaner refund experience I helped design, with quick presets and clear order context.',
		image: '/images/portfolio/peek-refund-flow.webp',
		alt: 'A Peek Pro refund modal with options to refund by amount or percentage, including quick-percentage presets.',
	},
	{
		slug: 'sphero-star-wars',
		category: 'project',
		title: 'Star Wars Collection',
		company: 'Sphero',
		story: "Marketing pages for Sphero's licensed Star Wars droids — BB-8, R2-D2, BB-9E — built with my team.",
		image: '/images/portfolio/sphero-star-wars.webp',
		alt: 'Sphero Star Wars product marketing pages for BB-8, Force Band, R2-D2, and BB-9E.',
	},
	{
		slug: 'resource-9box-grid',
		category: 'resource',
		title: '9-Box Talent Grid',
		company: 'Process & Team',
		story:
			'A performance/potential framework I use with my teams to guide development, retention, and succession conversations.',
		image: '/images/portfolio/resource-9box-grid.webp',
		alt: 'A nine-box performance versus potential talent-review grid with labeled quadrants like Future Leader and Core Employee.',
	},
	{
		slug: 'resource-lexi-copilot',
		category: 'resource',
		title: 'Lexi, an AI Brand Copilot',
		company: 'Talent.com',
		story:
			'A custom GPT I built to keep marketing copy on-brand across teams — tone, voice, and format guidelines baked right in.',
		image: '/images/portfolio/resource-lexi-copilot.webp',
		alt: 'A ChatGPT conversation with a custom GPT named Lexi answering a question about email subject-line copy guidelines.',
	},
	{
		slug: 'resource-segmented-control',
		category: 'resource',
		title: 'Segmented Control Spec',
		company: 'Design System',
		story:
			'Component documentation from a design system I maintained — anatomy, states, and usage guidance for engineers and designers alike.',
		image: '/images/portfolio/resource-segmented-control.webp',
		alt: 'A design-system specification page for a Segmented Control component, showing sizes, states, and usage examples.',
	},
];
