import { Calendar, Download, Eye, FileText, HardDrive } from "lucide-react";
import { getChapterHrefByName } from "../../data/chapters";
import type { NoteResource, ViewMode } from "../../data/notes";

interface NoteResourceCardProps {
	resource: NoteResource;
	viewMode: ViewMode;
	onDemoAction: (action: "View" | "Download", resource: NoteResource) => void;
}

export default function NoteResourceCard({
	resource,
	viewMode,
	onDemoAction,
}: NoteResourceCardProps) {
	const isList = viewMode === "list";

	return (
		<article
			className={`group rounded-2xl border border-white/10 bg-[#0D1428]/85 p-5 transition-all duration-200 hover:border-blue-400/40 hover:bg-[#111A33] hover:shadow-xl hover:shadow-blue-950/40 ${
				isList
					? "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
					: "flex flex-col justify-between"
			}`}
		>
			<div className="min-w-0 flex-1">
				<div className="flex flex-wrap items-center gap-2">
					<span className="inline-flex items-center gap-1.5 rounded-md border border-violet-400/25 bg-violet-500/15 px-2.5 py-0.5 text-xs font-semibold text-violet-300">
						<FileText className="h-3.5 w-3.5" aria-hidden="true" />
						{resource.formatLabel}
					</span>
					<a
						href={getChapterHrefByName(resource.chapter)}
						aria-label={`Open ${resource.chapter} chapter page`}
						className="rounded-md border border-blue-400/25 bg-blue-500/15 px-2.5 py-0.5 text-xs font-medium text-blue-300 transition-colors hover:border-blue-400/60 hover:bg-blue-500/25 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
					>
						{resource.chapter}
					</a>
					<span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs font-medium text-slate-300">
						{resource.materialType}
					</span>
					<span className="rounded-full border border-amber-400/25 bg-amber-500/10 px-2 py-0.5 text-[11px] font-medium text-amber-200">
						Demo Sample
					</span>
				</div>

				<h3 className="mt-3.5 text-base font-semibold leading-snug text-white transition-colors group-hover:text-blue-200 sm:text-lg">
					{resource.title}
				</h3>

				<p className="mt-1.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
					{resource.summary}
				</p>

				<div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-400">
					<span className="inline-flex items-center gap-1.5">
						<HardDrive className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
						<span>{resource.fileSize}</span>
					</span>
					<span className="inline-flex items-center gap-1.5">
						<Calendar className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
						<time dateTime={resource.uploadDate}>{resource.uploadDateLabel}</time>
					</span>
				</div>
			</div>

			<div
				className={`flex shrink-0 items-center gap-2.5 ${
					isList
						? "border-t border-white/10 pt-3 sm:border-t-0 sm:pt-0"
						: "mt-5 grid grid-cols-2 border-t border-white/10 pt-4"
				}`}
			>
				<button
					type="button"
					onClick={() => onDemoAction("View", resource)}
					aria-label={`View ${resource.title} (demonstration only)`}
					className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-blue-400/40 hover:bg-blue-500/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
				>
					<Eye className="h-3.5 w-3.5" aria-hidden="true" />
					<span>View</span>
				</button>
				<button
					type="button"
					onClick={() => onDemoAction("Download", resource)}
					aria-label={`Download ${resource.title} (demonstration only)`}
					className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm shadow-blue-600/20 transition-all hover:from-blue-500 hover:to-violet-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
				>
					<Download className="h-3.5 w-3.5" aria-hidden="true" />
					<span>Download</span>
				</button>
			</div>
		</article>
	);
}
