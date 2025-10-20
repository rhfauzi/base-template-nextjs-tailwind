"use client";
// import { Navbar } from "../components";

export default function Page() {
	return (
		<main className="h-screen">
			<div className="flex justify-center py-5">
				<div className="w-[80%] bg-red-900 rounded-md">
					<div className="h-auto">
						<div className="bg-yellow-300 h-[70px]">Nav</div>
						<div className="bg-orange-300 h-[100px]">Header</div>
					</div>

					{/* body content */}
					<div className="p-5 grid grid-cols-6 gap-5">
						{/* sidebar */}
						<div className="p-5 col-start-1 col-end-3 bg-yellow-400">
							Sidebar
						</div>
						<div className="p-5 col-start-3 col-end-7 bg-yellow-400">
							Content
						</div>
					</div>

					{/* Footer */}
					<footer className="p-5 bg-green-800 flex flex-col">Footer</footer>
				</div>
			</div>
		</main>
	);
}
