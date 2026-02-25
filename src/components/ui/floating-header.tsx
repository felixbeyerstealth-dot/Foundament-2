import React from 'react';
import { Zap, MenuIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Sheet, SheetContent, SheetFooter, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function FloatingHeader() {
	const [open, setOpen] = React.useState(false);

	const links = [
		{
			label: 'Wie wir arbeiten',
			href: '/wie-wir-arbeiten',
		},
		{
			label: 'Unser Angebot',
			href: '/unser-angebot',
		},
		{
			label: 'Unternehmen',
			href: '/unternehmen',
		},
	];

	return (
		<header
			className={cn(
				'sticky top-5 z-50',
				'mx-auto w-full max-w-4xl rounded-2xl border shadow-lg',
				'bg-white/95 supports-[backdrop-filter]:bg-white/80 backdrop-blur-lg',
			)}
		>
			<nav className="mx-auto flex items-center justify-between p-2 px-4">
				<Link to="/" className="hover:bg-accent flex cursor-pointer items-center gap-2 rounded-md px-2 py-1 duration-100">
					<div className="bg-brand-primary p-1 rounded-lg">
						<Zap className="size-4 text-brand-stone fill-brand-stone" />
					</div>
					<p className="text-lg font-bold tracking-tighter text-brand-primary">MeisterStart</p>
				</Link>
				<div className="hidden items-center gap-4 lg:flex">
					{links.map((link) => (
						<Link
							key={link.label}
							className={cn(
								buttonVariants({ variant: 'ghost', size: 'sm' }),
								"text-brand-primary/70 hover:text-brand-primary font-medium text-[15px]"
							)}
							to={link.href}
						>
							{link.label}
						</Link>
					))}
				</div>
				<div className="flex items-center gap-2">
					<Button size="sm" className="bg-brand-primary text-brand-stone font-bold rounded-xl px-6 py-2.5">Jetzt anfragen</Button>
					<Sheet open={open} onOpenChange={setOpen}>
						<Button
							size="icon"
							variant="outline"
							onClick={() => setOpen(!open)}
							className="lg:hidden border-brand-stone"
						>
							<MenuIcon className="size-4" />
						</Button>
						<SheetContent
							className="bg-brand-paper/95 gap-0 backdrop-blur-lg border-l-brand-stone"
							showClose={true}
							side="right"
						>
							<SheetHeader className="sr-only">
								<SheetTitle>Navigation Menü</SheetTitle>
								<SheetDescription>
									Wählen Sie eine Seite aus, um fortzufahren.
								</SheetDescription>
							</SheetHeader>
							<div className="grid gap-y-4 overflow-y-auto px-6 pt-16 pb-5">
								{links.map((link) => (
									<Link
										key={link.label}
										className={cn(
											buttonVariants({
												variant: 'ghost',
												className: 'justify-start text-lg font-bold text-brand-primary',
											})
										)}
										to={link.href}
										onClick={() => setOpen(false)}
									>
										{link.label}
									</Link>
								))}
							</div>
							<SheetFooter className="bg-brand-stone/10 border-t-brand-stone">
								<Button className="bg-brand-primary text-brand-stone font-bold">Jetzt anfragen</Button>
							</SheetFooter>
						</SheetContent>
					</Sheet>
				</div>
			</nav>
		</header>
	);
}
