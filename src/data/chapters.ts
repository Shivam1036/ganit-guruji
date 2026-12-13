import { SAMPLE_NOTES, type NoteChapter, type NoteResource } from "./notes";

export type ChapterIconName =
	| "Percent"
	| "TrendingUp"
	| "Scale"
	| "Hash"
	| "Clock"
	| "Gauge"
	| "Sigma"
	| "Triangle";

export type ChapterSortOption = "order" | "alphabetical";

export interface ChapterInfo {
	id: string;
	name: NoteChapter;
	slug: string;
	description: string;
	order: number;
	icon?: ChapterIconName;
}

export const CHAPTERS_DATA: ChapterInfo[] = [
	{
		id: "percentage",
		name: "Percentage",
		slug: "percentage",
		description:
			"Fraction-to-percentage conversions, successive change formulas, and exam-focused comparison shortcuts.",
		order: 1,
		icon: "Percent",
	},
	{
		id: "profit-loss",
		name: "Profit & Loss",
		slug: "profit-loss",
		description:
			"Cost price, selling price, markup, successive discounts, and dishonest dealer problem patterns.",
		order: 2,
		icon: "TrendingUp",
	},
	{
		id: "ratio-proportion",
		name: "Ratio & Proportion",
		slug: "ratio-proportion",
		description:
			"Compound ratios, partnerships, mixtures and alligation, and age-based quantitative problems.",
		order: 3,
		icon: "Scale",
	},
	{
		id: "number-system",
		name: "Number System",
		slug: "number-system",
		description:
			"Divisibility rules, remainder theorem, unit digits, factors, and HCF/LCM applications.",
		order: 4,
		icon: "Hash",
	},
	{
		id: "time-work",
		name: "Time & Work",
		slug: "time-work",
		description:
			"Work efficiency ratios, alternate-day schedules, pipes and cisterns, and wage distribution.",
		order: 5,
		icon: "Clock",
	},
	{
		id: "time-speed-distance",
		name: "Time-Speed-Distance",
		slug: "time-speed-distance",
		description:
			"Relative speed, trains, boats and streams, average speed, and circular track races.",
		order: 6,
		icon: "Gauge",
	},
	{
		id: "algebra",
		name: "Algebra",
		slug: "algebra",
		description:
			"Algebraic identities, symmetric expressions, surds and indices, and rapid value-putting methods.",
		order: 7,
		icon: "Sigma",
	},
	{
		id: "geometry",
		name: "Geometry",
		slug: "geometry",
		description:
			"Lines and angles, triangle congruence and similarity, circle theorems, chords, and tangents.",
		order: 8,
		icon: "Triangle",
	},
];

export function getChapterHref(slug: string): string {
	return `/chapters/${slug}/`;
}

export function getChapterBySlug(slug: string): ChapterInfo | undefined {
	return CHAPTERS_DATA.find((chapter) => chapter.slug === slug);
}

export function getChapterByName(name: NoteChapter): ChapterInfo | undefined {
	return CHAPTERS_DATA.find((chapter) => chapter.name === name);
}

export function getChapterHrefByName(name: NoteChapter): string {
	const chapter = getChapterByName(name);
	return chapter ? getChapterHref(chapter.slug) : "/chapters/";
}

export function getResourcesForChapter(
	chapterName: NoteChapter,
	notes: readonly NoteResource[] = SAMPLE_NOTES,
): NoteResource[] {
	return notes.filter((item) => item.chapter === chapterName);
}

export function getChapterResourceCount(
	chapterName: NoteChapter,
	notes: readonly NoteResource[] = SAMPLE_NOTES,
): number {
	return getResourcesForChapter(chapterName, notes).length;
}

export function getAdjacentChapters(order: number): {
	prev: ChapterInfo | null;
	next: ChapterInfo | null;
} {
	const sorted = [...CHAPTERS_DATA].sort((a, b) => a.order - b.order);
	const index = sorted.findIndex((chapter) => chapter.order === order);
	if (index === -1) {
		return { prev: null, next: null };
	}
	return {
		prev: index > 0 ? sorted[index - 1] : null,
		next: index < sorted.length - 1 ? sorted[index + 1] : null,
	};
}

export function filterAndSortChapters(
	chapters: readonly ChapterInfo[],
	{
		searchQuery,
		sortBy,
	}: {
		searchQuery: string;
		sortBy: ChapterSortOption;
	},
): ChapterInfo[] {
	const query = searchQuery.trim().toLowerCase();
	const filtered = chapters.filter(
		(chapter) =>
			query === "" ||
			chapter.name.toLowerCase().includes(query) ||
			chapter.description.toLowerCase().includes(query),
	);

	return [...filtered].sort((a, b) => {
		if (sortBy === "alphabetical") {
			return a.name.localeCompare(b.name);
		}
		return a.order - b.order;
	});
}
