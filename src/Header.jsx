import { ArrowDownRight, ArrowUpRight, Mail, MapPin } from 'lucide-react'

function Header({ id }) {
    return (
        <section id={id} className="mx-auto max-w-5xl px-4 pb-8 sm:px-8 sm:pb-10 xl:mr-0 xl:ml-100 xl:max-w-none xl:px-20">
            <p className="flex items-center gap-1 text-sm text-muted-foreground sm:text-lg">
                <MapPin aria-hidden="true" className="size-4 shrink-0" />
                <span>Athens, Greece</span>
            </p>
            <h1 className="mt-2 text-4xl leading-tight sm:text-5xl lg:text-6xl">
                Ilias Dimitrakakis<span className="text-accent-foreground">.</span>
            </h1>
            <p className="mt-1 font-semibold">Junior Full-Stack Developer</p>

            <p className="mt-3 max-w-prose text-sm leading-relaxed sm:text-base">
                Computer Science graduate, passionate about full-stack software with a focus on backend implementations,
                software architecture, testing and low-level systems development.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
                <a
                    href="#experience"
                    className="inline-flex min-h-11 items-center gap-1 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/85"
                >
                    Explore my experience
                    <ArrowDownRight aria-hidden="true" className="size-5 shrink-0" />
                </a>
                <div id="contact" className="flex flex-wrap items-center gap-x-5" tabIndex={-1}>
                    <a
                        className="inline-flex min-h-11 items-center gap-1 hover:text-accent-foreground"
                        href="https://github.com/liakourinoos"
                        target="_blank"
                        rel="noreferrer"
                    >
                        GitHub
                        <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0" />
                    </a>
                    <a
                        className="inline-flex min-h-11 items-center gap-1 hover:text-accent-foreground"
                        href="mailto:ilias.dimitrakakis.pro@gmail.com"
                    >
                        <Mail aria-hidden="true" className="size-3.5 shrink-0" />
                        Email
                    </a>
                </div>
            </div>
        </section>
    )
}

export default Header
