import { useMemo, useState } from "react";
import { ArrowRight, ArrowUpDown, BookOpen, Info, RotateCcw, X } from "lucide-react";
import {
	MATERIAL_TYPES,
	filterAndSortNotes,
	type MaterialType,
	type NoteChapter,
	type NoteResource,
} from "../../data/notes";
import NoteResourceCard from "../notes/NoteResourceCard";

type ChapterResourceSort = "newest" | "oldest";

interface ChapterResourcesViewProps {
	chapterName: NoteChapter;
	resources: NoteResource[];
}

export default function ChapterResourcesView({
	chapterName,
	resources,
}: ChapterResourcesViewProps) {
	const [selectedTypes, setSelectedTypes] = useState<MaterialType[]>([]);
	const [sortBy, setSortBy] = useState<ChapterResourceSort>("newest");
	const [demoNotice, setDemoNotice] = useState<string | null>(null);

	const typeCounts = useMemo(() => {
		const counts = {} as Record<MaterialType, number>;
		for (const type of MATERIAL_TYPES) {
			counts[type] = 0;
		}
		for (const item of resources) {
			counts[item.materialType] = (counts[item.materialType] ?? 0) + 1;
		}
		return counts;
	}, [resources]);

	const filteredResources = useMemo(
		() =>
			filterAndSortNotes(resources, {
				searchQuery: "",
				selectedChapters: [],
				selectedTypes,
				sortBy,
			}),
		[resources, selectedTypes, sortBy],
	);

	const handleToggleType = (type: MaterialType) => {
		setSelectedTypes((prev) =>
			prev.includes(type) ? prev.filter((item) => item !== type) : [...prev, type],
		);
	};

	const handleDemoAction = (action: "View" | "Download", resource: NoteResource) => {
		setDemoNotice(
			`Demonstration notice: "${resource.title}" (${action}) is sample library data. Real PDF files are not attached yet.`,
		);
	};

	return (
		<section aria-label={`${chapterName} study materials`} className="py-10 sm:py-14">
			<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
				{/* Demonstration Notice */}
				<div className="mb-8 flex items-start gap-3 rounded-2xl border border-amber-400/25 bg-amber-500/10 px-4 py-3.5 text-xs leading-relaxed text-amber-100 sm:text-sm">
					<Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
					<p>
						<span className="font-semibold text-amber-200">Demonstration Data:</span>{" "}
						Resources shown for <span className="font-medium text-white">{chapterName}</span>{" "}
						are sample preview items connected to the Notes Library. Real PDF files are
						not yet uploaded.
					</p>
				</div>

				{/* Filter & Sort Controls */}
				<div className="rounded-2xl border border-white/10 bg-[#0D1428]/85 p-4 sm:p-5">
					<div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
						<div className="space-y-2">
							<p className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
								Filter by Material Type
							</p>
							<div
								role="group"
								aria-label="Filter resources by material type"
								className="flex flex-wrap gap-2"
							>
								{MATERIAL_TYPES.map((type) => {
									const isActive = selectedTypes.includes(type);
									const count = typeCounts[type];
									return (
										<button
											key={type}
											type="button"
											onClick={() => handleToggleType(type)}
											aria-pressed={isActive}
											className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
												isActive
													? "border-blue-400/50 bg-gradient-to-r from-blue-600/30 to-violet-600/30 text-white"
													: "border-white/10 bg-[#080D1B] text-slate-300 hover:border-white/25 hover:text-white"
											}`}
										>
											<span>{type}</span>
											<span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-slate-300">
												{count}
											</span>
										</button>
									);
								})}
							</div>
						</div>

						<div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3 lg:border-t-0 lg:pt-0">
							{selectedTypes.length > 0 && (
								<button
									type="button"
									onClick={() => setSelectedTypes([])}
									className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-blue-300 transition-colors hover:border-blue-400/40 hover:bg-blue-500/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
								>
									<RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
									<span>Clear filters</span>
								</button>
							)}

							<div className="flex items-center gap-2">
								<label
									htmlFor="chapter-sort-select"
									className="inline-flex items-center gap-1 text-xs font-medium text-slate-400"
								>
									<ArrowUpDown className="h-3.5 w-3.5" aria-hidden="true" />
									<span>Sort:</span>
								</label>
								<select
									id="chapter-sort-select"
									value={sortBy}
									onChange={(event) =>
										setSortBy(event.target.value as ChapterResourceSort)
									}
									className="rounded-xl border border-white/15 bg-[#080D1B] px-3 py-2 text-xs font-medium text-slate-200 focus:border-blue-400/60 focus:outline-none focus:ring-2 focus:ring-blue-500/25"
								>
									<option value="newest">Newest first</option>
									<option value="oldest">Oldest first</option>
								</select>
							</div>
						</div>
					</div>
				</div>

				{/* Demonstration Action Notice */}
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

				{/* Resource List or Clear Empty State */}
				{filteredResources.length > 0 ? (
					<div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
						{filteredResources.map((resource) => (
							<NoteResourceCard
								key={resource.id}
								resource={resource}
								viewMode="grid"
								onDemoAction={handleDemoAction}
							/>
						))}
					</div>
				) : (
					<div className="mt-6 rounded-2xl border border-white/10 bg-[#0D1428]/70 px-6 py-14 text-center">
						<div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-blue-300">
							<BookOpen className="h-5 w-5" aria-hidden="true" />
						</div>
						<h2 className="mt-4 text-base font-semibold text-white">
							{resources.length === 0
								? `No resources available yet for ${chapterName}`
								: "No matching resources for selected material types"}
						</h2>
						<p className="mx-auto mt-2 max-w-md text-sm text-slate-400">
							{resources.length === 0
								? "Study materials for this chapter have not been added yet. You can explore other available notes in the full library."
								: "Try clearing the material type filter or browse all resources in the Notes Library."}
						</p>
						<div className="mt-6 flex flex-wrap items-center justify-center gap-3">
							{selectedTypes.length > 0 && (
								<button
									type="button"
									onClick={() => setSelectedTypes([])}
									className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-blue-400/40 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
								>
									<RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
									<span>Clear Filters</span>
								</button>
							)}
							<a
								href="/notes/"
								className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2.5 text-xs font-semibold text-white transition-all hover:from-blue-500 hover:to-violet-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
							>
								<span>Explore Full Notes Library</span>
								<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
							</a>
						</div>
					</div>
				)}
			</div>
		</section>
	);
}
