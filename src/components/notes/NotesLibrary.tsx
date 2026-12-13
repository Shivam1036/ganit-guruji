import { useEffect, useMemo, useState } from "react";
import {
	ArrowUpDown,
	Info,
	LayoutGrid,
	List,
	RotateCcw,
	Search,
	SlidersHorizontal,
	X,
} from "lucide-react";
import {
	MATERIAL_TYPES,
	NOTE_CHAPTERS,
	SAMPLE_NOTES,
	filterAndSortNotes,
	paginateNotes,
	type MaterialType,
	type NoteChapter,
	type NoteResource,
	type SortOption,
	type ViewMode,
} from "../../data/notes";
import NoteResourceCard from "./NoteResourceCard";
import NotesFiltersPanel from "./NotesFiltersPanel";
import NotesPagination from "./NotesPagination";

const ITEMS_PER_PAGE = 6;

function countByField<T extends string>(
	items: NoteResource[],
	keys: readonly T[],
	getter: (item: NoteResource) => T,
): Record<T, number> {
	const counts = {} as Record<T, number>;
	for (const key of keys) {
		counts[key] = 0;
	}
	for (const item of items) {
		const value = getter(item);
		counts[value] = (counts[value] ?? 0) + 1;
	}
	return counts;
}

export default function NotesLibrary() {
	const [searchQuery, setSearchQuery] = useState("");
	const [selectedChapters, setSelectedChapters] = useState<NoteChapter[]>([]);
	const [selectedTypes, setSelectedTypes] = useState<MaterialType[]>([]);
	const [sortBy, setSortBy] = useState<SortOption>("newest");
	const [viewMode, setViewMode] = useState<ViewMode>("grid");
	const [currentPage, setCurrentPage] = useState(1);
	const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
	const [demoNotice, setDemoNotice] = useState<string | null>(null);

	useEffect(() => {
		const params = new URLSearchParams(window.location.search);
		const chapterParam = params.get("chapter");
		if (chapterParam && NOTE_CHAPTERS.includes(chapterParam as NoteChapter)) {
			setSelectedChapters([chapterParam as NoteChapter]);
		}
	}, []);

	const chapterCounts = useMemo(
		() => countByField(SAMPLE_NOTES, NOTE_CHAPTERS, (item) => item.chapter),
		[],
	);
	const typeCounts = useMemo(
		() => countByField(SAMPLE_NOTES, MATERIAL_TYPES, (item) => item.materialType),
		[],
	);

	const filteredAndSorted = useMemo(
		() =>
			filterAndSortNotes(SAMPLE_NOTES, {
				searchQuery,
				selectedChapters,
				selectedTypes,
				sortBy,
			}),
		[searchQuery, selectedChapters, selectedTypes, sortBy],
	);

	const {
		items: paginatedItems,
		currentPage: safePage,
		totalPages,
	} = useMemo(
		() => paginateNotes(filteredAndSorted, currentPage, ITEMS_PER_PAGE),
		[filteredAndSorted, currentPage],
	);

	const activeFilterCount = selectedChapters.length + selectedTypes.length;
	const hasAnyControls = searchQuery.trim().length > 0 || activeFilterCount > 0;

	const handleToggleChapter = (chapter: NoteChapter) => {
		setSelectedChapters((prev) =>
			prev.includes(chapter) ? prev.filter((c) => c !== chapter) : [...prev, chapter],
		);
		setCurrentPage(1);
	};

	const handleToggleType = (type: MaterialType) => {
		setSelectedTypes((prev) =>
			prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type],
		);
		setCurrentPage(1);
	};

	const handleSearchChange = (value: string) => {
		setSearchQuery(value);
		setCurrentPage(1);
	};

	const handleSortChange = (nextSort: SortOption) => {
		setSortBy(nextSort);
		setCurrentPage(1);
	};

	const handleClearFilters = () => {
		setSelectedChapters([]);
		setSelectedTypes([]);
		setCurrentPage(1);
	};

	const handleResetAll = () => {
		setSearchQuery("");
		setSelectedChapters([]);
		setSelectedTypes([]);
		setSortBy("newest");
		setCurrentPage(1);
	};

	const handleDemoAction = (action: "View" | "Download", resource: NoteResource) => {
		setDemoNotice(
			`Demonstration notice: "${resource.title}" (${action}) is sample library data. Real PDF files are not attached yet.`,
		);
	};

	const startNumber =
		filteredAndSorted.length === 0 ? 0 : (safePage - 1) * ITEMS_PER_PAGE + 1;
	const endNumber = Math.min(safePage * ITEMS_PER_PAGE, filteredAndSorted.length);

	return (
		<section aria-label="Mathematics notes library" className="py-10 sm:py-14">
			<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
				{/* Demonstration Notice */}
				<div className="mb-8 flex items-start gap-3 rounded-2xl border border-amber-400/25 bg-amber-500/10 px-4 py-3.5 text-xs leading-relaxed text-amber-100 sm:text-sm">
					<Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
					<p>
						<span className="font-semibold text-amber-200">Demonstration Data:</span>{" "}
						The 8 PDF resources listed below are sample entries for testing search,
						filters, sorting, view modes, and pagination. Actual PDF uploads are not
						yet connected.
					</p>
				</div>

				<div className="grid grid-cols-1 gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
					{/* Desktop Sidebar Filters */}
					<aside aria-label="Resource filters" className="hidden lg:block">
						<div className="sticky top-24">
							<NotesFiltersPanel
								selectedChapters={selectedChapters}
								selectedTypes={selectedTypes}
								chapterCounts={chapterCounts}
								typeCounts={typeCounts}
								onToggleChapter={handleToggleChapter}
								onToggleType={handleToggleType}
								onClearFilters={handleClearFilters}
								idPrefix="desktop"
							/>
						</div>
					</aside>

					{/* Main Library Area */}
					<div className="min-w-0">
						{/* Search + Controls Bar */}
						<div className="space-y-4 rounded-2xl border border-white/10 bg-[#0D1428]/85 p-4 sm:p-5">
							<div className="flex flex-col gap-3 sm:flex-row sm:items-center">
								<div className="relative flex-1">
									<label htmlFor="notes-library-search" className="sr-only">
										Search notes by resource title or chapter
									</label>
									<Search
										className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
										aria-hidden="true"
									/>
									<input
										id="notes-library-search"
										type="search"
										value={searchQuery}
										onChange={(event) => handleSearchChange(event.target.value)}
										placeholder="Search by title or chapter (e.g., Percentage, PYQ, Geometry)..."
										className="w-full rounded-xl border border-white/15 bg-[#080D1B] py-2.5 pl-10 pr-10 text-sm text-white placeholder:text-slate-400 focus:border-blue-400/60 focus:outline-none focus:ring-2 focus:ring-blue-500/25"
									/>
									{searchQuery && (
										<button
											type="button"
											onClick={() => handleSearchChange("")}
											aria-label="Clear search"
											className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
										>
											<X className="h-4 w-4" aria-hidden="true" />
										</button>
									)}
								</div>

								{hasAnyControls && (
									<button
										type="button"
										onClick={handleResetAll}
										className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-blue-400/40 hover:bg-blue-500/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
									>
										<RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
										<span>Reset</span>
									</button>
								)}
							</div>

							<div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3.5">
								{/* Mobile Filter Toggle + Results Count */}
								<div className="flex flex-wrap items-center gap-3">
									<button
										type="button"
										onClick={() => setMobileFiltersOpen((prev) => !prev)}
										aria-expanded={mobileFiltersOpen}
										aria-controls="mobile-filters-panel"
										className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-blue-400/40 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 lg:hidden"
									>
										<SlidersHorizontal
											className="h-3.5 w-3.5 text-blue-400"
											aria-hidden="true"
										/>
										<span>Filters</span>
										{activeFilterCount > 0 && (
											<span className="rounded-full bg-blue-500 px-1.5 py-0.5 text-[11px] font-bold text-white">
												{activeFilterCount}
											</span>
										)}
									</button>

									<p className="text-xs text-slate-400 sm:text-sm" aria-live="polite">
										Showing{" "}
										<span className="font-semibold text-white">
											{startNumber}–{endNumber}
										</span>{" "}
										of{" "}
										<span className="font-semibold text-white">
											{filteredAndSorted.length}
										</span>{" "}
										resource{filteredAndSorted.length === 1 ? "" : "s"}
									</p>
								</div>

								{/* Sort + Grid/List View Toggle */}
								<div className="flex flex-wrap items-center gap-2.5">
									<div className="flex items-center gap-2">
										<label
											htmlFor="notes-sort-select"
											className="inline-flex items-center gap-1 text-xs font-medium text-slate-400"
										>
											<ArrowUpDown className="h-3.5 w-3.5" aria-hidden="true" />
											<span className="sr-only sm:not-sr-only">Sort:</span>
										</label>
										<select
											id="notes-sort-select"
											value={sortBy}
											onChange={(event) =>
												handleSortChange(event.target.value as SortOption)
											}
											className="rounded-xl border border-white/15 bg-[#080D1B] px-3 py-2 text-xs font-medium text-slate-200 focus:border-blue-400/60 focus:outline-none focus:ring-2 focus:ring-blue-500/25"
										>
											<option value="newest">Newest first</option>
											<option value="oldest">Oldest first</option>
											<option value="alphabetical">Alphabetical order</option>
										</select>
									</div>

									<div
										role="group"
										aria-label="View layout"
										className="inline-flex rounded-xl border border-white/15 bg-[#080D1B] p-1"
									>
										<button
											type="button"
											onClick={() => setViewMode("grid")}
											aria-pressed={viewMode === "grid"}
											aria-label="Grid view"
											className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
												viewMode === "grid"
													? "bg-gradient-to-r from-blue-600 to-violet-600 text-white"
													: "text-slate-400 hover:text-white"
											}`}
										>
											<LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
											<span className="hidden sm:inline">Grid</span>
										</button>
										<button
											type="button"
											onClick={() => setViewMode("list")}
											aria-pressed={viewMode === "list"}
											aria-label="List view"
											className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
												viewMode === "list"
													? "bg-gradient-to-r from-blue-600 to-violet-600 text-white"
													: "text-slate-400 hover:text-white"
											}`}
										>
											<List className="h-3.5 w-3.5" aria-hidden="true" />
											<span className="hidden sm:inline">List</span>
										</button>
									</div>
								</div>
							</div>

							{/* Active Filter Chips */}
							{activeFilterCount > 0 && (
								<div className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-3">
									{selectedChapters.map((chapter) => (
										<button
											key={chapter}
											type="button"
											onClick={() => handleToggleChapter(chapter)}
											className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/30 bg-blue-500/15 px-3 py-1 text-xs font-medium text-blue-200 transition-colors hover:bg-blue-500/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
										>
											<span>{chapter}</span>
											<X className="h-3 w-3" aria-hidden="true" />
										</button>
									))}
									{selectedTypes.map((type) => (
										<button
											key={type}
											type="button"
											onClick={() => handleToggleType(type)}
											className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/30 bg-violet-500/15 px-3 py-1 text-xs font-medium text-violet-200 transition-colors hover:bg-violet-500/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
										>
											<span>{type}</span>
											<X className="h-3 w-3" aria-hidden="true" />
										</button>
									))}
									<button
										type="button"
										onClick={handleClearFilters}
										className="text-xs font-medium text-slate-400 underline underline-offset-4 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
									>
										Clear all filters
									</button>
								</div>
							)}
						</div>

						{/* Collapsible Mobile Filters Panel */}
						{mobileFiltersOpen && (
							<div id="mobile-filters-panel" className="mt-4 lg:hidden">
								<NotesFiltersPanel
									selectedChapters={selectedChapters}
									selectedTypes={selectedTypes}
									chapterCounts={chapterCounts}
									typeCounts={typeCounts}
									onToggleChapter={handleToggleChapter}
									onToggleType={handleToggleType}
									onClearFilters={handleClearFilters}
									idPrefix="mobile"
								/>
							</div>
						)}

						{/* Demonstration Action Feedback */}
						{demoNotice && (
							<div
								role="status"
								aria-live="polite"
								className="mt-5 flex items-start justify-between gap-3 rounded-xl border border-blue-400/30 bg-blue-500/10 px-4 py-3 text-xs text-blue-200 sm:text-sm"
							>
								<div className="flex items-start gap-2.5">
									<Info
										className="mt-0.5 h-4 w-4 shrink-0 text-blue-300"
										aria-hidden="true"
									/>
									<span>{demoNotice}</span>
								</div>
								<button
									type="button"
									onClick={() => setDemoNotice(null)}
									aria-label="Dismiss demonstration notice"
									className="shrink-0 rounded-lg p-1 text-blue-300 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
								>
									<X className="h-4 w-4" aria-hidden="true" />
								</button>
							</div>
						)}

						{/* Results Grid / List or Empty State */}
						{paginatedItems.length > 0 ? (
							<div
								className={
									viewMode === "grid"
										? "mt-6 grid grid-cols-1 gap-5 md:grid-cols-2"
										: "mt-6 flex flex-col gap-4"
								}
							>
								{paginatedItems.map((resource) => (
									<NoteResourceCard
										key={resource.id}
										resource={resource}
										viewMode={viewMode}
										onDemoAction={handleDemoAction}
									/>
								))}
							</div>
						) : (
							<div className="mt-6 rounded-2xl border border-white/10 bg-[#0D1428]/70 px-6 py-14 text-center">
								<p className="text-base font-semibold text-white">
									No matching notes found
								</p>
								<p className="mt-2 text-sm text-slate-400">
									Try clearing one or more filters or adjusting your search keywords.
								</p>
								<button
									type="button"
									onClick={handleResetAll}
									className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2.5 text-xs font-semibold text-white transition-all hover:from-blue-500 hover:to-violet-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
								>
									<RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
									<span>Reset Search &amp; Filters</span>
								</button>
							</div>
						)}

						<NotesPagination
							currentPage={safePage}
							totalPages={totalPages}
							onPageChange={setCurrentPage}
						/>
					</div>
				</div>
			</div>
		</section>
	);
}
