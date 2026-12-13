import { useMemo, useState } from "react";
import { ArrowRight, ArrowUpDown, BookOpen, RotateCcw, Search, X } from "lucide-react";
import {
	CHAPTERS_DATA,
	filterAndSortChapters,
	getChapterHref,
	getChapterResourceCount,
	type ChapterSortOption,
} from "../../data/chapters";
import ChapterIcon from "./ChapterIcon";

export default function ChaptersDirectory() {
	const [searchQuery, setSearchQuery] = useState("");
	const [sortBy, setSortBy] = useState<ChapterSortOption>("order");

	const resourceCounts = useMemo(() => {
		const map: Record<string, number> = {};
		for (const chapter of CHAPTERS_DATA) {
			map[chapter.id] = getChapterResourceCount(chapter.name);
		}
		return map;
	}, []);

	const visibleChapters = useMemo(
		() => filterAndSortChapters(CHAPTERS_DATA, { searchQuery, sortBy }),
		[searchQuery, sortBy],
	);

	const hasActiveSearch = searchQuery.trim().length > 0;

	return (
		<section aria-label="Mathematics chapters directory" className="py-10 sm:py-14">
			<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
				{/* Search and Sort Controls */}
				<div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#0D1428]/85 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
					<div className="relative flex-1">
						<label htmlFor="chapters-directory-search" className="sr-only">
							Search mathematics chapters
						</label>
						<Search
							className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
							aria-hidden="true"
						/>
						<input
							id="chapters-directory-search"
							type="search"
							value={searchQuery}
							onChange={(event) => setSearchQuery(event.target.value)}
							placeholder="Search chapters (e.g., Percentage, Algebra, Geometry)..."
							className="w-full rounded-xl border border-white/15 bg-[#080D1B] py-2.5 pl-10 pr-10 text-sm text-white placeholder:text-slate-400 focus:border-blue-400/60 focus:outline-none focus:ring-2 focus:ring-blue-500/25"
						/>
						{searchQuery && (
							<button
								type="button"
								onClick={() => setSearchQuery("")}
								aria-label="Clear chapter search"
								className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
							>
								<X className="h-4 w-4" aria-hidden="true" />
							</button>
						)}
					</div>

					<div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
						<p className="text-xs text-slate-400 sm:text-sm" aria-live="polite">
							Showing <span className="font-semibold text-white">{visibleChapters.length}</span>{" "}
							of <span className="font-semibold text-white">{CHAPTERS_DATA.length}</span> chapters
						</p>

						<div className="flex items-center gap-2">
							<label
								htmlFor="chapters-sort-select"
								className="inline-flex items-center gap-1 text-xs font-medium text-slate-400"
							>
								<ArrowUpDown className="h-3.5 w-3.5" aria-hidden="true" />
								<span>Sort:</span>
							</label>
							<select
								id="chapters-sort-select"
								value={sortBy}
								onChange={(event) =>
									setSortBy(event.target.value as ChapterSortOption)
								}
								className="rounded-xl border border-white/15 bg-[#080D1B] px-3 py-2 text-xs font-medium text-slate-200 focus:border-blue-400/60 focus:outline-none focus:ring-2 focus:ring-blue-500/25"
							>
								<option value="order">Default order</option>
								<option value="alphabetical">Alphabetical (A–Z)</option>
							</select>
						</div>
					</div>
				</div>

				{/* Chapter Cards Grid */}
				{visibleChapters.length > 0 ? (
					<div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
						{visibleChapters.map((chapter) => {
							const count = resourceCounts[chapter.id] ?? 0;
							const href = getChapterHref(chapter.slug);
							return (
								<article
									key={chapter.id}
									className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0D1428]/85 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-[#111A33] hover:shadow-xl hover:shadow-blue-950/50"
								>
									<div
										className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/0 to-transparent transition-all duration-300 group-hover:via-blue-400/60"
										aria-hidden="true"
									/>

									<div>
										<div className="flex items-start justify-between gap-3">
											<div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/20 bg-gradient-to-br from-blue-500/15 to-violet-500/15 text-blue-300 transition-transform duration-300 group-hover:scale-105 group-hover:text-white">
												<ChapterIcon name={chapter.icon} />
											</div>
											<span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-300">
												<BookOpen
													className="h-3.5 w-3.5 text-violet-400"
													aria-hidden="true"
												/>
												<span>
													{count} {count === 1 ? "Resource" : "Resources"}
												</span>
											</span>
										</div>

										<h2 className="mt-5 text-lg font-semibold text-white transition-colors group-hover:text-blue-200">
											{chapter.name}
										</h2>
										<p className="mt-2 text-sm leading-relaxed text-slate-400">
											{chapter.description}
										</p>
									</div>

									<div className="mt-6 border-t border-white/10 pt-4">
										<a
											href={href}
											className="inline-flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-all hover:border-blue-400/40 hover:bg-gradient-to-r hover:from-blue-600/25 hover:to-violet-600/25 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
										>
											<span>Explore Chapter</span>
											<ArrowRight
												className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
												aria-hidden="true"
											/>
										</a>
									</div>
								</article>
							);
						})}
					</div>
				) : (
					<div className="mt-8 rounded-2xl border border-white/10 bg-[#0D1428]/70 px-6 py-14 text-center">
						<p className="text-base font-semibold text-white">No matching chapters found</p>
						<p className="mt-2 text-sm text-slate-400">
							{hasActiveSearch
								? `No chapters matched "${searchQuery.trim()}".`
								: "Try clearing your search query."}
						</p>
						<button
							type="button"
							onClick={() => setSearchQuery("")}
							className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2.5 text-xs font-semibold text-white transition-all hover:from-blue-500 hover:to-violet-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
						>
							<RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
							<span>Reset Search</span>
						</button>
					</div>
				)}
			</div>
		</section>
	);
}
