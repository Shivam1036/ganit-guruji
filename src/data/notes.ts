export const NOTE_CHAPTERS = [
	"Percentage",
	"Profit & Loss",
	"Ratio & Proportion",
	"Number System",
	"Time & Work",
	"Time-Speed-Distance",
	"Algebra",
	"Geometry",
] as const;

export type NoteChapter = (typeof NOTE_CHAPTERS)[number];

export const MATERIAL_TYPES = [
	"Handwritten Notes",
	"Typed Notes",
	"Formula Sheets",
	"Short Tricks",
	"PYQs",
	"Practice Sets",
	"Mock Tests",
] as const;

export type MaterialType = (typeof MATERIAL_TYPES)[number];

export type SortOption = "newest" | "oldest" | "alphabetical";
export type ViewMode = "grid" | "list";

export interface NoteResource {
	id: string;
	title: string;
	chapter: NoteChapter;
	materialType: MaterialType;
	formatLabel: "PDF";
	fileSize: string;
	uploadDate: string; // ISO YYYY-MM-DD for deterministic sorting
	uploadDateLabel: string;
	summary: string;
	isDemo: true;
}

export interface NotesQueryOptions {
	searchQuery: string;
	selectedChapters: readonly NoteChapter[];
	selectedTypes: readonly MaterialType[];
	sortBy: SortOption;
}

export function filterAndSortNotes(
	items: readonly NoteResource[],
	{ searchQuery, selectedChapters, selectedTypes, sortBy }: NotesQueryOptions,
): NoteResource[] {
	const query = searchQuery.trim().toLowerCase();

	const filtered = items.filter((item) => {
		const matchesSearch =
			query === "" ||
			item.title.toLowerCase().includes(query) ||
			item.chapter.toLowerCase().includes(query);

		const matchesChapter =
			selectedChapters.length === 0 || selectedChapters.includes(item.chapter);

		const matchesType =
			selectedTypes.length === 0 || selectedTypes.includes(item.materialType);

		return matchesSearch && matchesChapter && matchesType;
	});

	return [...filtered].sort((a, b) => {
		if (sortBy === "newest") {
			return b.uploadDate.localeCompare(a.uploadDate);
		}
		if (sortBy === "oldest") {
			return a.uploadDate.localeCompare(b.uploadDate);
		}
		return a.title.localeCompare(b.title);
	});
}

export function paginateNotes(
	items: readonly NoteResource[],
	page: number,
	pageSize: number,
): { items: NoteResource[]; currentPage: number; totalPages: number } {
	const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
	const currentPage = Math.min(Math.max(1, page), totalPages);
	const start = (currentPage - 1) * pageSize;
	return {
		items: items.slice(start, start + pageSize),
		currentPage,
		totalPages,
	};
}

export const SAMPLE_NOTES: NoteResource[] = [
	{
		id: "note-percentage-handwritten",
		title: "Percentage Complete Handwritten Classroom Notes",
		chapter: "Percentage",
		materialType: "Handwritten Notes",
		formatLabel: "PDF",
		fileSize: "3.8 MB",
		uploadDate: "2026-12-11",
		uploadDateLabel: "11 Dec 2026",
		summary: "Fraction-to-percentage tables, successive change cases, and exam examples.",
		isDemo: true,
	},
	{
		id: "note-profit-loss-formula",
		title: "Profit, Loss & Discount Formula Sheet",
		chapter: "Profit & Loss",
		materialType: "Formula Sheets",
		formatLabel: "PDF",
		fileSize: "1.2 MB",
		uploadDate: "2026-12-09",
		uploadDateLabel: "09 Dec 2026",
		summary: "Quick-reference sheet covering CP, SP, markup, discount, and faulty weights.",
		isDemo: true,
	},
	{
		id: "note-ratio-typed",
		title: "Ratio, Proportion & Mixture Typed Concept Guide",
		chapter: "Ratio & Proportion",
		materialType: "Typed Notes",
		formatLabel: "PDF",
		fileSize: "2.6 MB",
		uploadDate: "2026-12-06",
		uploadDateLabel: "06 Dec 2026",
		summary: "Structured notes on compound ratios, partnerships, alligation, and ages.",
		isDemo: true,
	},
	{
		id: "note-number-system-tricks",
		title: "Number System Remainder & Divisibility Short Tricks",
		chapter: "Number System",
		materialType: "Short Tricks",
		formatLabel: "PDF",
		fileSize: "1.5 MB",
		uploadDate: "2026-12-03",
		uploadDateLabel: "03 Dec 2026",
		summary: "Rapid techniques for unit digits, Euler totient remainders, and divisibility.",
		isDemo: true,
	},
	{
		id: "note-time-work-pyqs",
		title: "Time & Work SSC CGL Tier-I & II PYQ Compilation",
		chapter: "Time & Work",
		materialType: "PYQs",
		formatLabel: "PDF",
		fileSize: "4.1 MB",
		uploadDate: "2026-11-28",
		uploadDateLabel: "28 Nov 2026",
		summary: "Previous year questions on efficiency ratios, alternate days, and cisterns.",
		isDemo: true,
	},
	{
		id: "note-tsd-practice",
		title: "Time-Speed-Distance Trains & Boats Practice Set",
		chapter: "Time-Speed-Distance",
		materialType: "Practice Sets",
		formatLabel: "PDF",
		fileSize: "2.9 MB",
		uploadDate: "2026-11-22",
		uploadDateLabel: "22 Nov 2026",
		summary: "Graded problem set on relative speed, boats, streams, and circular tracks.",
		isDemo: true,
	},
	{
		id: "note-algebra-mock",
		title: "Algebra Identities & Value Putting Mock Test",
		chapter: "Algebra",
		materialType: "Mock Tests",
		formatLabel: "PDF",
		fileSize: "1.9 MB",
		uploadDate: "2026-11-16",
		uploadDateLabel: "16 Nov 2026",
		summary: "Timed 25-question drill focused on symmetric expressions and surds.",
		isDemo: true,
	},
	{
		id: "note-geometry-formula",
		title: "Geometry Triangles & Circles Complete Formula Sheet",
		chapter: "Geometry",
		materialType: "Formula Sheets",
		formatLabel: "PDF",
		fileSize: "3.2 MB",
		uploadDate: "2026-11-10",
		uploadDateLabel: "10 Nov 2026",
		summary: "Visual theorem summary covering congruence, similarity, chords, and tangents.",
		isDemo: true,
	},
];
