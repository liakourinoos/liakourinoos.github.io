import { useCallback, useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/theme/useTheme';
import { drawSample } from './vamana/sampler.js';
import { drawPlot, pickPoint } from './vamana/plot.js';

const distanceFormat = new Intl.NumberFormat(undefined, { maximumSignificantDigits: 4 });
const recallFormat = new Intl.NumberFormat(undefined, { style: 'percent', maximumFractionDigits: 1 });
const countFormat = new Intl.NumberFormat();

function Playground() {
    const { isDark } = useTheme();
    const [sample, setSample] = useState(null);
    const [query, setQuery] = useState(0);
    const [k, setK] = useState(20);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const section = useRef(null);
    const canvas = useRef(null);
    const positions = useRef([]);

    const resample = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const next = await drawSample();
            setSample(next);
            setQuery(Math.floor(Math.random() * next.points.length));
        } catch (failure) {
            setError(failure.message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                observer.disconnect();
                resample();
            }
        });
        observer.observe(section.current);
        return () => observer.disconnect();
    }, [resample]);

    useEffect(() => {
        if (!sample) return;
        const plot = canvas.current;
        const draw = () => {
            positions.current = drawPlot(
                plot, sample.points, query, sample.neighbors[query].slice(0, k), sample.exact[query].slice(0, k),
            );
        };
        const observer = new ResizeObserver(draw);
        observer.observe(plot);
        return () => observer.disconnect();
    }, [sample, query, k, isDark]);

    const neighbors = sample ? sample.neighbors[query].slice(0, k) : [];
    const exact = sample ? sample.exact[query].slice(0, k) : [];
    const matches = neighbors.filter(([index]) => exact.includes(index)).length;

    function selectPoint(event) {
        const index = pickPoint(positions.current, canvas.current, event.clientX, event.clientY);
        if (index >= 0) setQuery(index);
    }

    return (
        <section id="playground" ref={section} aria-labelledby="playground-heading" className="mx-auto max-w-5xl px-4 py-6 sm:px-8">
            <h2 id="playground-heading" className="text-2xl font-bold tracking-tight">Playground</h2>

            <article className="vamana-demo mt-5 overflow-hidden rounded-xl border bg-card text-card-foreground shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3">
                    <div className="min-w-0">
                        <h3 className="text-sm font-bold">k-Approximate Nearest Neighbor Search (k-anns)</h3>
                        <p className="mt-1 text-xs text-muted-foreground" role="status">
                            {sample
                                ? countFormat.format(sample.points.length) + ' of ' + countFormat.format(sample.total) + ' points'
                                : '100 points per draw'}
                        </p>
                    </div>
                    <Button type="button" size="sm" disabled={loading} onClick={resample}>
                        {loading ? 'Drawing…' : 'Draw 100 points'}
                    </Button>
                </div>

                <div className="space-y-2 border-b bg-muted px-4 py-3 text-sm text-muted-foreground">
                    <p>The original project used 100-dimensional vectors from the 2024 ACM SIGMOD Programming Contest.</p>
                    <p>The project uses Vamana indexing. Its stitched version builds a graph for each filter and joins those graphs.</p>
                    <p>This demo uses two dimensions so you can see the points and their neighbors.</p>
                    <p>The demo runs plain Vamana.</p>
                    <a className="font-medium text-accent-foreground underline underline-offset-4" href="https://dbgroup.cs.tsinghua.edu.cn/sigmod2024/task.shtml?content=description" target="_blank" rel="noreferrer">
                        2024 ACM SIGMOD Programming Contest
                    </a>
                </div>

                {error && <p role="alert" className="border-b px-4 py-3 text-sm text-destructive">{error}</p>}

                <div className="grid gap-px bg-border md:grid-cols-[minmax(0,1fr)_minmax(280px,320px)]">
                    <figure className="min-w-0 bg-card p-3 sm:p-4">
                        <canvas
                            ref={canvas}
                            role="img"
                            aria-label="Sampled points. Purple rings mark ground-truth neighbors. Green lines connect the query point to Vamana results."
                            className="block aspect-[4/3] w-full cursor-crosshair"
                            onClick={selectPoint}
                        />
                        <figcaption className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground">
                            <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full bg-(--plot-query)" />Query point</span>
                            <span className="inline-flex items-center gap-1.5"><span className="size-3 rounded-full border-2 border-(--plot-exact)" />Ground truth</span>
                            <span className="inline-flex items-center gap-1.5"><span className="h-0.5 w-4 bg-(--plot-vamana)" />Vamana results</span>
                        </figcaption>
                    </figure>

                    <div className="min-w-0 bg-card p-4">
                        <div className="flex items-center justify-between gap-2 rounded-md border bg-muted px-3 py-2" aria-live="polite">
                            <div>
                                <h4 className="text-sm font-bold">Recall@{k}</h4>
                                <p className="text-xs text-muted-foreground">{sample ? matches + ' of ' + k + ' neighbors match' : 'Waiting for a sample'}</p>
                            </div>
                            <p className="text-lg font-bold tabular-nums text-accent-foreground">{sample ? recallFormat.format(matches / k) : '—'}</p>
                        </div>

                        <div className="mt-3 grid gap-1.5">
                            <label htmlFor="vamana-query" className="text-xs font-medium">Query point</label>
                            <select id="vamana-query" disabled={!sample} value={query} onChange={event => setQuery(Number(event.target.value))} className="h-9 min-w-0 rounded-md border bg-background px-2 text-sm disabled:opacity-60">
                                {sample
                                    ? sample.points.map((point, index) => <option key={point.id} value={index}>Point {point.id}</option>)
                                    : <option value={0}>No sample</option>}
                            </select>
                        </div>
                        <div className="mt-3 grid gap-1.5">
                            <label htmlFor="vamana-k" className="flex justify-between gap-2 text-xs font-medium">
                                Neighbor count <output htmlFor="vamana-k">{k}</output>
                            </label>
                            <input id="vamana-k" type="range" min="1" max="20" value={k} onChange={event => setK(Number(event.target.value))} className="h-5 w-full accent-accent-foreground" />
                        </div>
                        {sample && (
                            <div className="mt-3 max-h-64 overflow-auto">
                                <table aria-label="Vamana and ground-truth results by rank" className="w-full text-left text-xs tabular-nums">
                                    <thead className="sticky top-0 bg-card text-muted-foreground">
                                        <tr>
                                            <th scope="col" className="pb-2 pr-2 font-medium">Rank</th>
                                            <th scope="col" className="pb-2 pr-2 font-medium">Vamana ID</th>
                                            <th scope="col" className="pb-2 pr-2 font-medium">Exact ID</th>
                                            <th scope="col" className="pb-2 text-right font-medium">Distance</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {neighbors.map(([index, distance], rank) => (
                                            <tr key={index} className="border-t">
                                                <td className="py-1.5 pr-2 text-muted-foreground">{rank + 1}</td>
                                                <td className="py-1.5 pr-2">{sample.points[index].id}</td>
                                                <td className="py-1.5 pr-2">{sample.points[exact[rank]].id}</td>
                                                <td className="py-1.5 text-right">{distanceFormat.format(distance)}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </article>
        </section>
    );
}

export default Playground;
