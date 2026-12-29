import { GraduationCap, Layers, Monitor, Server, Terminal, Wrench } from 'lucide-react';

const skills = [
    { category: 'Backend', icon: Server, items: ['PHP', 'Laravel', 'SQL'] },
    { category: 'Frontend', icon: Monitor, items: ['JavaScript', 'React', 'Tailwind CSS'] },
    { category: 'Systems', icon: Terminal, items: ['C/C++', 'Python', 'Bash', 'Linux'] },
    { category: 'Tools & testing', icon: Wrench, items: ['Git', 'Docker', 'PHPUnit', 'Dusk'] },
];

function Skills() {
    return (
        <section id="skills" aria-labelledby="skills-heading" className="mx-auto max-w-5xl px-4 pt-5 sm:px-8">
            <div className="flex items-center justify-between gap-4">
                <div>
                    <h2 id="skills-heading" className="text-2xl font-bold tracking-tight">Technical toolkit</h2>
                    <p className="mt-1 text-xs text-muted-foreground">Technologies I work with:</p>
                </div>
                <Layers aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-lg border bg-border">
                {skills.map(({ category, icon: Icon = Layers, items }) => (
                    <div key={category} className="min-w-0 bg-card p-3 text-card-foreground sm:p-4">
                        <h3 className="flex items-center gap-2 text-sm font-bold wrap-anywhere">
                            <Icon aria-hidden="true" className="size-4 shrink-0 text-accent-foreground" />
                            {category}
                        </h3>
                        <ul role="list" className="mt-1 flex flex-wrap gap-x-1 text-xs text-muted-foreground">
                            {items.map((skill, index) => (
                                <li key={skill} className="min-w-0 wrap-anywhere">
                                    {index > 0 && <span aria-hidden="true" className="mr-1">·</span>}
                                    {skill}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
                {skills.length % 2 !== 0 && <div aria-hidden="true" className="bg-card" />}
            </div>

            <div className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3 gap-y-1 pb-8 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center">
                <span className="inline-flex size-9 items-center justify-center rounded-md border text-accent-foreground">
                    <GraduationCap aria-hidden="true" className="size-4" />
                </span>
                <div>
                    <h3 className="text-sm font-bold">B.Sc. Computer Science</h3>
                    <p className="text-xs text-muted-foreground">National and Kapodistrian University of Athens</p>
                </div>

                <p className="col-start-2 text-xs tabular-nums text-muted-foreground sm:col-start-3 sm:row-start-1">
                    <time dateTime="2020">2020</time> – <time dateTime="2026">2026</time>
                </p>
            </div>
        </section>
    );
}

export default Skills;
