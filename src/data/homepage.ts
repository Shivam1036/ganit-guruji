import { CHAPTERS_DATA, getChapterHref, type ChapterIconName } from "./chapters";
export type { ChapterIconName };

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
	{ id: "home", label: "Home", href: "/" },
	{ id: "notes", label: "Notes", href: "/notes/" },
	{ id: "chapters", label: "Chapters", href: "/chapters/" },
	{ id: "classes", label: "YouTube Classes", href: "/#youtube-classes" },
	{ id: "about", label: "About", href: "#about" },
];

export const CHAPTERS: ChapterItem[] = CHAPTERS_DATA.map((chapter) => ({
	id: chapter.id,
	title: chapter.name,
	subtitle: chapter.description,
	icon: chapter.icon ?? "Percent",
	href: getChapterHref(chapter.slug),
}));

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
