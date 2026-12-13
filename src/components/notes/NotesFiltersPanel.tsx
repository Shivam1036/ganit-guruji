import { ArrowUpRight, Check, RotateCcw } from "lucide-react";
import { getChapterHrefByName } from "../../data/chapters";
import {
	MATERIAL_TYPES,
	NOTE_CHAPTERS,
	type MaterialType,
	type NoteChapter,
} from "../../data/notes";

interface FilterGroupProps<T extends string> {
	legend: string;
	options: readonly T[];
	selected: readonly T[];
	counts: Record<T, number>;
	onToggle: (value: T) => void;
	getOptionHref?: (value: T) => string;
	idPrefix: string;
}

function FilterGroup<T extends string>({
	legend,
	options,
	selected,
	counts,
	onToggle,
	getOptionHref,
	idPrefix,
}: FilterGroupProps<T>) {
	return (
		<fieldset className="space-y-2.5">
			<legend className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
				{legend}
			</legend>
			<div className="space-y-1.5">
				{options.map((option) => {
					const isChecked = selected.includes(option);
					const inputId = `${idPrefix}-${option.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
					const optionHref = getOptionHref ? getOptionHref(option) : undefined;
					return (
						<div key={option} className="flex items-center gap-1.5">
							<label
								htmlFor={inputId}
								className={`flex min-w-0 flex-1 cursor-pointer items-center justify-between gap-2 rounded-xl border px-3 py-2 text-sm transition-colors ${
									isChecked
										? "border-blue-400/40 bg-blue-500/15 text-white"
										: "border-white/5 bg-white/[0.02] text-slate-300 hover:border-white/15 hover:bg-white/5 hover:text-white"
								}`}
							>
								<span className="flex min-w-0 items-center gap-2.5">
									<input
										id={inputId}
										type="checkbox"
										checked={isChecked}
										onChange={() => onToggle(option)}
										className="sr-only"
									/>
									<span
										aria-hidden="true"
										className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
											isChecked
												? "border-blue-400 bg-gradient-to-br from-blue-500 to-violet-600 text-white"
												: "border-white/25 bg-[#080D1B]"
										}`}
									>
										{isChecked && <Check className="h-3 w-3" />}
									</span>
									<span className="truncate">{option}</span>
								</span>
								<span className="shrink-0 text-xs text-slate-400">
									{counts[option]}
								</span>
							</label>
							{optionHref && (
								<a
									href={optionHref}
									title={`Open ${option} chapter page`}
									aria-label={`Open ${option} chapter page`}
									className="inline-flex h-9 w-8 shrink-0 items-center justify-center rounded-xl border border-white/5 bg-white/[0.02] text-slate-400 transition-colors hover:border-blue-400/40 hover:bg-blue-500/15 hover:text-blue-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
								>
									<ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
								</a>
							)}
						</div>
					);
				})}
			</div>
		</fieldset>
	);
}

interface NotesFiltersPanelProps {
	selectedChapters: NoteChapter[];
	selectedTypes: MaterialType[];
	chapterCounts: Record<NoteChapter, number>;
	typeCounts: Record<MaterialType, number>;
	onToggleChapter: (chapter: NoteChapter) => void;
	onToggleType: (type: MaterialType) => void;
	onClearFilters: () => void;
	idPrefix: string;
}

export default function NotesFiltersPanel({
	selectedChapters,
	selectedTypes,
	chapterCounts,
	typeCounts,
	onToggleChapter,
	onToggleType,
	onClearFilters,
	idPrefix,
}: NotesFiltersPanelProps) {
	const activeFilterCount = selectedChapters.length + selectedTypes.length;

	return (
		<div className="space-y-6 rounded-2xl border border-white/10 bg-[#0D1428]/85 p-5">
			<div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3.5">
				<div>
					<h2 className="text-sm font-semibold text-white">Filter Resources</h2>
					<p className="text-xs text-slate-400">
						{activeFilterCount > 0
							? `${activeFilterCount} filter${activeFilterCount === 1 ? "" : "s"} active`
							: "All chapters & formats"}
					</p>
				</div>
				{activeFilterCount > 0 && (
					<button
						type="button"
						onClick={onClearFilters}
						className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-blue-300 transition-colors hover:border-blue-400/40 hover:bg-blue-500/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
					>
						<RotateCcw className="h-3 w-3" aria-hidden="true" />
						<span>Clear all</span>
					</button>
				)}
			</div>

			<FilterGroup
				legend="Chapter"
				options={NOTE_CHAPTERS}
				selected={selectedChapters}
				counts={chapterCounts}
				onToggle={onToggleChapter}
				getOptionHref={getChapterHrefByName}
				idPrefix={`${idPrefix}-chapter`}
			/>

			<div className="border-t border-white/10 pt-5">
				<FilterGroup
					legend="Material Type"
					options={MATERIAL_TYPES}
					selected={selectedTypes}
					counts={typeCounts}
					onToggle={onToggleType}
					idPrefix={`${idPrefix}-type`}
				/>
			</div>
		</div>
	);
}
