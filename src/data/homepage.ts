export type ChapterIconName =
	| "Percent"
	| "TrendingUp"
	| "Scale"
	| "Hash"
	| "Clock"
	| "Gauge"
	| "Sigma"
	| "Triangle";

export interface NavItem {
	id: string;
	label: string;
	href: string;
}

export interface ChapterItem {
	id: string;
	title: string;
	subtitle: string;
	icon: ChapterIconName;
	href: string;
}

export interface SampleUploadItem {
	id: string;
	title: string;
	chapter: string;
	materialType: string;
	formatLabel: string;
	summary: string;
	isTemporarySample: true;
}

export interface YouTubeClassItem {
	id: string;
	title: string;
	chapter: string;
	durationLabel: string;
	examTag: string;
	description: string;
	isPlaceholder: true;
}

export const NAV_ITEMS: NavItem[] = [
	{ id: "home", label: "Home", href: "#top" },
	{ id: "notes", label: "Notes", href: "#latest-uploads" },
	{ id: "chapters", label: "Chapters", href: "#chapters" },
	{ id: "classes", label: "YouTube Classes", href: "#youtube-classes" },
	{ id: "about", label: "About", href: "#about" },
];

export const CHAPTERS: ChapterItem[] = [
	{
		id: "percentage",
		title: "Percentage",
		subtitle: "Fraction conversions, successive change, and exam shortcuts",
		icon: "Percent",
		href: "#chapters",
	},
	{
		id: "profit-loss",
		title: "Profit & Loss",
		subtitle: "Cost price, selling price, discounts, and dishonest dealer problems",
		icon: "TrendingUp",
		href: "#chapters",
	},
	{
		id: "ratio-proportion",
		title: "Ratio & Proportion",
		subtitle: "Compound ratios, partnerships, mixtures, and age variations",
		icon: "Scale",
		href: "#chapters",
	},
	{
		id: "number-system",
		title: "Number System",
		subtitle: "Divisibility rules, remainders, unit digits, and HCF/LCM",
		icon: "Hash",
		href: "#chapters",
	},
	{
		id: "time-work",
		title: "Time & Work",
		subtitle: "Work efficiency, alternate days, pipes, cisterns, and wages",
		icon: "Clock",
		href: "#chapters",
	},
	{
		id: "time-speed-distance",
		title: "Time Speed Distance",
		subtitle: "Relative motion, trains, boats & streams, and circular tracks",
		icon: "Gauge",
		href: "#chapters",
	},
	{
		id: "algebra",
		title: "Algebra",
		subtitle: "Standard identities, surds, indices, and value-putting methods",
		icon: "Sigma",
		href: "#chapters",
	},
	{
		id: "geometry",
		title: "Geometry",
		subtitle: "Lines, triangles, congruence, circles, and cyclic properties",
		icon: "Triangle",
		href: "#chapters",
	},
];

export const SAMPLE_UPLOADS: SampleUploadItem[] = [
	{
		id: "sample-percentage-pyq",
		title: "Percentage Core Concepts & PYQ Sheet (Sample)",
		chapter: "Percentage",
		materialType: "Formula & PYQ Notes",
		formatLabel: "PDF",
		summary: "Temporary placeholder entry showing upcoming chapter-wise PDF structure.",
		isTemporarySample: true,
	},
	{
		id: "sample-geometry-theorems",
		title: "Geometry Theorems Quick Revision (Sample)",
		chapter: "Geometry",
		materialType: "Concept Handout",
		formatLabel: "PDF",
		summary: "Temporary placeholder entry for triangle and circle theorem summaries.",
		isTemporarySample: true,
	},
	{
		id: "sample-tsd-practice",
		title: "Time, Speed & Distance Practice Set (Sample)",
		chapter: "Time Speed Distance",
		materialType: "Practice Sheet",
		formatLabel: "PDF",
		summary: "Temporary placeholder entry representing structured Tier-I & Tier-II drills.",
		isTemporarySample: true,
	},
];

export const YOUTUBE_CLASSES: YouTubeClassItem[] = [
	{
		id: "sample-class-number-system",
		title: "Number System: Remainder Theorem & Divisibility Shortcuts",
		chapter: "Number System",
		durationLabel: "Placeholder Video",
		examTag: "SSC CGL & CHSL",
		description:
			"Preview slot for upcoming step-by-step video walkthroughs covering high-weightage SSC arithmetic and number theory questions.",
		isPlaceholder: true,
	},
	{
		id: "sample-class-algebra",
		title: "Algebraic Identities & Fast Substitution Techniques",
		chapter: "Algebra",
		durationLabel: "Placeholder Video",
		examTag: "Tier-I & Tier-II",
		description:
			"Preview slot for concept-first problem solving designed to improve speed and accuracy under exam time pressure.",
		isPlaceholder: true,
	},
];
