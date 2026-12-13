import { ChevronLeft, ChevronRight } from "lucide-react";

interface NotesPaginationProps {
	currentPage: number;
	totalPages: number;
	onPageChange: (page: number) => void;
}

export default function NotesPagination({
	currentPage,
	totalPages,
	onPageChange,
}: NotesPaginationProps) {
	if (totalPages <= 1) {
		return null;
	}

	const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

	return (
		<nav
			aria-label="Notes library pagination"
			className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6"
		>
			<p className="text-xs text-slate-400 sm:text-sm">
				Page <span className="font-semibold text-white">{currentPage}</span> of{" "}
				<span className="font-semibold text-white">{totalPages}</span>
			</p>

			<div className="flex items-center gap-1.5">
				<button
					type="button"
					onClick={() => onPageChange(currentPage - 1)}
					disabled={currentPage <= 1}
					aria-label="Previous page"
					className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-white/20 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
				>
					<ChevronLeft className="h-4 w-4" aria-hidden="true" />
					<span>Previous</span>
				</button>

				<div className="flex items-center gap-1">
					{pages.map((page) => {
						const isCurrent = page === currentPage;
						return (
							<button
								key={page}
								type="button"
								onClick={() => onPageChange(page)}
								aria-current={isCurrent ? "page" : undefined}
								aria-label={`Page ${page}`}
								className={`h-9 min-w-9 rounded-xl px-2.5 text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
									isCurrent
										? "border border-blue-400/40 bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-md shadow-blue-600/20"
										: "border border-white/10 bg-white/5 text-slate-300 hover:border-white/20 hover:bg-white/10 hover:text-white"
								}`}
							>
								{page}
							</button>
						);
					})}
				</div>

				<button
					type="button"
					onClick={() => onPageChange(currentPage + 1)}
					disabled={currentPage >= totalPages}
					aria-label="Next page"
					className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-white/20 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
				>
					<span>Next</span>
					<ChevronRight className="h-4 w-4" aria-hidden="true" />
				</button>
			</div>
		</nav>
	);
}
