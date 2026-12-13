import { useState } from "react";
import { Download, Eye, FileText, Info } from "lucide-react";
import { SAMPLE_UPLOADS } from "../data/homepage";

export default function LatestUploadsList() {
	const [notice, setNotice] = useState<string | null>(null);

	const handlePlaceholderAction = (action: "View" | "Download", title: string) => {
		setNotice(
			`Temporary placeholder: "${title}" (${action}) is sample preview data and no PDF file is connected yet.`,
		);
	};

	return (
		<div>
			<div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
				{SAMPLE_UPLOADS.map((item) => (
					<article
						key={item.id}
						className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0D1428]/85 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-[#111A33] hover:shadow-xl hover:shadow-violet-950/40"
					>
						<div>
							<div className="flex items-center justify-between gap-2">
								<span className="inline-flex items-center gap-1.5 rounded-md border border-violet-400/25 bg-violet-500/15 px-2.5 py-1 text-xs font-semibold text-violet-300">
									<FileText className="h-3.5 w-3.5" aria-hidden="true" />
									{item.formatLabel}
								</span>
								<span className="rounded-full border border-amber-400/25 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-medium text-amber-200">
									Temporary Sample
								</span>
							</div>

							<h3 className="mt-4 text-lg font-semibold leading-snug text-white">
								{item.title}
							</h3>

							<dl className="mt-4 space-y-1.5 text-sm">
								<div className="flex items-center justify-between gap-2">
									<dt className="text-slate-400">Chapter</dt>
									<dd className="font-medium text-blue-300">{item.chapter}</dd>
								</div>
								<div className="flex items-center justify-between gap-2">
									<dt className="text-slate-400">Material Type</dt>
									<dd className="font-medium text-slate-200">
										{item.materialType}
									</dd>
								</div>
							</dl>

							<p className="mt-3 text-xs leading-relaxed text-slate-400">
								{item.summary}
							</p>
						</div>

						<div className="mt-6 grid grid-cols-2 gap-2.5 border-t border-white/10 pt-4">
							<button
								type="button"
								onClick={() => handlePlaceholderAction("View", item.title)}
								className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-blue-400/40 hover:bg-blue-500/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
							>
								<Eye className="h-3.5 w-3.5" aria-hidden="true" />
								<span>View (Sample)</span>
							</button>
							<button
								type="button"
								onClick={() => handlePlaceholderAction("Download", item.title)}
								className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600/90 to-violet-600/90 px-3 py-2 text-xs font-semibold text-white transition-all hover:from-blue-500 hover:to-violet-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
							>
								<Download className="h-3.5 w-3.5" aria-hidden="true" />
								<span>Download</span>
							</button>
						</div>
					</article>
				))}
			</div>

			{notice && (
				<div
					role="status"
					aria-live="polite"
					className="mt-5 flex items-start gap-2.5 rounded-xl border border-blue-400/30 bg-blue-500/10 px-4 py-3 text-sm text-blue-200"
				>
					<Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-300" aria-hidden="true" />
					<span>{notice}</span>
				</div>
			)}
		</div>
	);
}
