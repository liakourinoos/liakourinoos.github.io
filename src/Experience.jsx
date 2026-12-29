import { Building2 } from 'lucide-react';

// Save logos in src/assets with the exact company name and a .png, .jpg, or .img extension.
const companyLogos = import.meta.glob('./assets/*.{png,jpg,img}', {
    eager: true,
    import: 'default',
    query: '?url',
});

const logoExtensions = ['png', 'jpg', 'img'];

// Use YYYY-MM for startDate so entries sort by year and month.
const experience = [
    {
        company: 'ITML',
        projects: [
            {
                name: 'Verimpact',
                summary: 'Help build and maintain the Verimpact application at ITML.',
            },
        ],
        general_title: 'Software development',
        startDate: '2026-04',
        period: 'Apr 2026 - Present',
        stack: ['PHP', 'Laravel', 'MySQL', 'PHPUnit', 'Git'],
        journey: [
            {
                position: 'Junior Full-Stack Developer',
                startDate: '2026-10',
                period: 'Oct 2026 - Present',
                description: [
                    'Build features and API endpoints that archive historical data.',
                    'Improve request validation and expand automated test coverage.',
                    'Maintain and refactor existing application workflows.',
                ],
            },
            {
                position: 'Software Development Intern',
                startDate: '2026-04',
                period: 'Apr - Oct 2026',
                description: [
                    'Helped refactor a Laravel application.',
                    'Added automated tests and improved request validation.',
                ],
            },
        ],
    },
];

function compareNewestFirst(first, second) {
    return (second.startDate ?? '').localeCompare(first.startDate ?? '');
}

function Experience() {
    return (
        <section id="experience" aria-labelledby="experience-heading" className="mx-auto max-w-5xl px-4 py-6 sm:px-8 sm:py-8">
            <h2 id="experience-heading" className="text-2xl font-bold tracking-tight">Professional Experience</h2>
            <p className="mt-1 text-xs text-muted-foreground">Building and improving real-world software.</p>

            <div className="mt-5 grid gap-4">
                {experience.toSorted(compareNewestFirst).map(({ company, projects = [], general_title, period, stack, journey }) => {
                    const logo = logoExtensions
                        .map((extension) => companyLogos[`./assets/${company}.${extension}`])
                        .find(Boolean);

                    return (
                        <article key={company} className="rounded-xl border bg-card text-card-foreground shadow-sm">
                            <header className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b px-4 py-4 sm:px-5">
                                <span className="inline-flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-md border bg-accent">
                                    {logo ? (
                                        <img src={logo} alt="" width={32} height={32} className="size-8 object-contain" />
                                    ) : (
                                        <Building2 aria-hidden="true" className="size-5 text-accent-foreground" />
                                    )}
                                </span>
                                <div className="min-w-0">
                                    <h3 className="text-base font-bold">{company}</h3>
                                    <p className="text-xs text-muted-foreground">{general_title}</p>
                                </div>
                                <p className="w-full pl-13 text-xs text-muted-foreground sm:ml-auto sm:w-auto sm:pl-0">{period}</p>
                            </header>

                            <div className="px-4 py-4 sm:px-5">
                                <ol role="list" className="list-none">
                                    {journey.toSorted(compareNewestFirst).map(({ position, period: rolePeriod, description }) => (
                                        <li key={`${position}-${rolePeriod}`} className="group grid grid-cols-[1rem_minmax(0,1fr)] gap-x-2">
                                            <span aria-hidden="true" className="flex flex-col items-center pt-1.5">
                                                <span className="size-2 shrink-0 rounded-full border border-primary group-first:bg-primary" />
                                                <span className="w-px flex-1 bg-border group-last:hidden" />
                                            </span>
                                            <div className="pb-4 group-last:pb-0">
                                                <div className="flex flex-col gap-x-4 gap-y-1 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between">
                                                    <h4 className="text-sm font-bold">{position}</h4>
                                                    <p className="text-xs text-muted-foreground">{rolePeriod}</p>
                                                </div>
                                                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-sm">
                                                    {description.map((item) => <li key={item}>{item}</li>)}
                                                </ul>
                                            </div>
                                        </li>
                                    ))}
                                </ol>

                                {projects.length > 0 && (
                                    <div className="mt-5 border-t pt-4">
                                        <h4 className="text-sm font-bold">Projects</h4>
                                        <ul role="list" className="mt-3 space-y-3">
                                            {projects.toSorted(compareNewestFirst).map(({ name, summary, highlights = [] }) => (
                                                <li key={name} className="rounded-md border bg-muted/40 p-3">
                                                    <h5 className="text-sm font-semibold text-accent-foreground">{name}</h5>
                                                    {summary && <p className="mt-1 text-sm text-muted-foreground">{summary}</p>}
                                                    {highlights.length > 0 && (
                                                        <ul className="mt-1 list-disc space-y-0.5 pl-4 text-sm">
                                                            {highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                                                        </ul>
                                                    )}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                <ul aria-label="Technologies" role="list" className="mt-5 flex flex-wrap gap-1.5">
                                    {stack.map((technology) => (
                                        <li key={technology} className="rounded-md border bg-muted px-2 py-1 text-xs text-muted-foreground">
                                            {technology}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </article>
                    );
                })}
            </div>
        </section>
    );
}

export default Experience;
