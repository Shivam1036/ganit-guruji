import { useMemo, useState } from "react";
import { ArrowRight, BookOpen, FileText, Search, X } from "lucide-react";
import { CHAPTERS, SAMPLE_UPLOADS } from "../data/homepage";

export default function HeroSearch() {
	const [query, setQuery] = useState("");
	const [isFocused, setIsFocused] = useState(false);

	const trimmed = query.trim().toLowerCase();

	const results = useMemo(() => {
		if (!trimmed) {
			return { chapters: [], uploads: [] };
		}

		const chapters = CHAPTERS.filter(
			(ch) =>
				ch.title.toLowerCase().includes(trimmed) ||
				ch.subtitle.toLowerCase().includes(trimmed),
		);

		const uploads = SAMPLE_UPLOADS.filter(
			(item) =>
				item.title.toLowerCase().includes(trimmed) ||
				item.chapter.toLowerCase().includes(trimmed) ||
				item.materialType.toLowerCase().includes(trimmed),
		);

		return { chapters, uploads };
	}, [trimmed]);

	const hasResults = results.chapters.length > 0 || results.uploads.length > 0;
	const showPanel = isFocused && trimmed.length > 0;

	return (
		<div className="relative mx-auto mt-8 w-full max-w-2xl">
			<form
				role="search"
				aria-label="Search mathematics chapters and notes"
				onSubmit={(event) => event.preventDefault()}
				className="relative"
			>
				<label htmlFor="hero-math-search" className="sr-only">
					Search mathematics chapters and study notes
				</label>
				<div className="group relative flex items-center rounded-2xl border border-white/15 bg-[#0E162B]/90 p-1.5 shadow-2xl shadow-blue-950/50 backdrop-blur-md transition-all duration-200 focus-within:border-blue-400/60 focus-within:ring-2 focus-within:ring-blue-500/25">
					<Search
						className="ml-3.5 h-5 w-5 shrink-0 text-slate-400 transition-colors group-focus-within:text-blue-400"
						aria-hidden="true"
					/>
					<input
						id="hero-math-search"
						type="search"
						value={query}
						onChange={(event) => setQuery(event.target.value)}
						onFocus={() => setIsFocused(true)}
						onBlur={() => {
							setTimeout(() => setIsFocused(false), 150);
						}}
						placeholder="Search chapters or notes (e.g., Percentage, Algebra, Geometry)..."
						className="w-full bg-transparent px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none sm:text-base"
					/>
					{query && (
						<button
							type="button"
							onClick={() => setQuery("")}
							aria-label="Clear search query"
							className="mr-1.5 rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
						>
							<X className="h-4 w-4" aria-hidden="true" />
						</button>
					)}
					<button
						type="submit"
						onClick={() => setIsFocused(true)}
						className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition-all hover:from-blue-500 hover:to-violet-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
					>
						<span>Search</span>
					</button>
				</div>
			</form>

			{showPanel && (
				<div
					role="region"
					aria-live="polite"
					aria-label="Search suggestions"
					className="absolute left-0 right-0 top-full z-30 mt-2.5 overflow-hidden rounded-2xl border border-white/15 bg-[#0D1529]/95 p-3 text-left shadow-2xl shadow-black/60 backdrop-blur-xl"
				>
					{hasResults ? (
						<div className="space-y-3">
							{results.chapters.length > 0 && (
								<div>
									<p className="px-2.5 pb-1.5 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
										Chapters
									</p>
									<ul className="space-y-1">
										{results.chapters.map((ch) => (
											<li key={ch.id}>
												<a
													href={ch.href}
													onMouseDown={() => setIsFocused(false)}
													className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
												>
													<span className="flex items-center gap-2.5">
														<BookOpen
															className="h-4 w-4 text-blue-400"
															aria-hidden="true"
														/>
														<span className="font-medium">{ch.title}</span>
													</span>
													<ArrowRight
														className="h-4 w-4 text-slate-500"
														aria-hidden="true"
													/>
												</a>
											</li>
										))}
									</ul>
								</div>
							)}

							{results.uploads.length > 0 && (
								<div>
									<p className="px-2.5 pb-1.5 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
										Sample Uploads (Temporary Preview)
									</p>
									<ul className="space-y-1">
										{results.uploads.map((item) => (
											<li key={item.id}>
												<a
													href="#latest-uploads"
													onMouseDown={() => setIsFocused(false)}
													className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
												>
													<span className="flex items-center gap-2.5">
														<FileText
															className="h-4 w-4 text-violet-400"
															aria-hidden="true"
														/>
														<span>{item.title}</span>
													</span>
													<span className="rounded bg-violet-500/15 px-2 py-0.5 text-[11px] font-medium text-violet-300">
														{item.formatLabel}
													</span>
												</a>
											</li>
										))}
									</ul>
								</div>
							)}
						</div>
					) : (
						<p className="px-3 py-2 text-sm text-slate-400">
							No matching chapters or sample notes for &ldquo;{query.trim()}&rdquo;.
						</p>
					)}
				</div>
			)}
		</div>
	);
}
