import { useEffect, useState } from "react";
import { Menu, Sigma, X } from "lucide-react";
import { NAV_ITEMS } from "../data/homepage";

interface NavbarProps {
	initialActiveId?: string;
}

export default function Navbar({ initialActiveId = "home" }: NavbarProps) {
	const [activeId, setActiveId] = useState(initialActiveId);
	const [mobileOpen, setMobileOpen] = useState(false);

	useEffect(() => {
		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				setMobileOpen(false);
			}
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, []);

	const handleNavClick = (id: string) => {
		setActiveId(id);
		setMobileOpen(false);
	};

	return (
		<header className="sticky top-0 z-40 border-b border-white/10 bg-[#080D1B]/85 backdrop-blur-xl">
			<nav
				aria-label="Primary navigation"
				className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
			>
				<a
					href="#top"
					onClick={() => handleNavClick("home")}
					className="group inline-flex items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
				>
					<span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 text-white shadow-lg shadow-blue-500/20 transition-transform duration-200 group-hover:scale-105">
						<Sigma className="h-5 w-5" aria-hidden="true" />
					</span>
					<span className="flex flex-col leading-none">
						<span className="text-lg font-bold tracking-tight text-white">
							Ganit{" "}
							<span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
								Guru
							</span>
						</span>
						<span className="text-[10px] font-medium tracking-widest text-slate-400 uppercase">
							SSC Mathematics
						</span>
					</span>
				</a>

				<ul className="hidden items-center gap-1.5 md:flex">
					{NAV_ITEMS.map((item) => {
						const isActive = activeId === item.id;
						return (
							<li key={item.id}>
								<a
									href={item.href}
									onClick={() => handleNavClick(item.id)}
									aria-current={isActive ? "page" : undefined}
									className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
										isActive
											? "border border-blue-400/30 bg-gradient-to-r from-blue-500/20 to-violet-500/20 text-white shadow-sm shadow-blue-500/10"
											: "border border-transparent text-slate-300 hover:border-white/10 hover:bg-white/5 hover:text-white"
									}`}
								>
									{item.label}
								</a>
							</li>
						);
					})}
				</ul>

				<button
					type="button"
					onClick={() => setMobileOpen((prev) => !prev)}
					aria-expanded={mobileOpen}
					aria-controls="mobile-navigation"
					aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
					className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/5 p-2 text-slate-200 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 md:hidden"
				>
					{mobileOpen ? (
						<X className="h-5 w-5" aria-hidden="true" />
					) : (
						<Menu className="h-5 w-5" aria-hidden="true" />
					)}
				</button>
			</nav>

			{mobileOpen && (
				<div
					id="mobile-navigation"
					className="border-t border-white/10 bg-[#0B1224]/95 px-4 py-3 backdrop-blur-xl md:hidden"
				>
					<ul className="flex flex-col gap-1">
						{NAV_ITEMS.map((item) => {
							const isActive = activeId === item.id;
							return (
								<li key={item.id}>
									<a
										href={item.href}
										onClick={() => handleNavClick(item.id)}
										aria-current={isActive ? "page" : undefined}
										className={`block rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
											isActive
												? "border border-blue-400/30 bg-gradient-to-r from-blue-500/20 to-violet-500/20 text-white"
												: "text-slate-300 hover:bg-white/5 hover:text-white"
										}`}
									>
										{item.label}
									</a>
								</li>
							);
						})}
					</ul>
				</div>
			)}
		</header>
	);
}
