'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { ChartFigure } from '@/components/shared/ChartFigure';
import { type ChartConfig, ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';

const ENVIRONMENT = 'Apple M2, 8 cores, 16 GiB, go1.26.1, 18,608,609 rows.';

const legend = <ChartLegend content={<ChartLegendContent />} />;

const seconds = (value: number) => `${value.toFixed(3)} s`;
const workersLabel = (workers: unknown) => (String(workers) === '1' ? '1 worker' : `${workers} workers`);

const stagesConfig = {
	index: { color: 'var(--ink-secondary)', label: 'Index' },
	load: { color: 'var(--ink)', label: 'Load' },
	verify: { color: 'var(--ink-tertiary)', label: 'Verify' },
} satisfies ChartConfig;

/** Seconds, from the `full` rows of benchmarks/20261229-011154.txt in peru-ruc-lookup. That run did not download the file. */
const stagesData = [
	{ index: 11.949, load: 48.405, total: 66.004, verify: 5.649, workers: '1' },
	{ index: 12.085, load: 48.029, total: 65.763, verify: 5.649, workers: '2' },
	{ index: 11.979, load: 46.677, total: 64.305, verify: 5.649, workers: '4' },
];

const stagesLabel = (workers: unknown) => {
	const row = stagesData.find(item => item.workers === String(workers));
	return row ? `${workersLabel(workers)} · ${seconds(row.total)}` : workersLabel(workers);
};

/** Where the time of a sync goes, for each number of parser workers. */
export function SyncStagesChart() {
	return (
		<ChartFigure
			description={`Each bar is a full sync without the download, split by stage. The file was verified once, so that stage is the same in the three bars. ${ENVIRONMENT}`}
			meta='one run · lower is better'
			title='Sync time (s) vs. workers'
		>
			<ChartContainer className='aspect-auto h-64 w-full sm:h-72' config={stagesConfig}>
				<BarChart accessibilityLayer data={stagesData} margin={{ left: 0, right: 8, top: 8 }} maxBarSize={72}>
					<CartesianGrid vertical={false} />
					<XAxis axisLine={false} dataKey='workers' tickFormatter={workersLabel} tickLine={false} tickMargin={8} />
					<YAxis axisLine={false} tickLine={false} tickMargin={4} width={36} />
					<ChartTooltip content={<ChartTooltipContent labelFormatter={stagesLabel} valueFormatter={seconds} />} />
					<Bar dataKey='verify' fill='var(--color-verify)' stackId='sync' />
					<Bar dataKey='load' fill='var(--color-load)' stackId='sync' />
					<Bar dataKey='index' fill='var(--color-index)' radius={[2, 2, 0, 0]} stackId='sync' />
					{legend}
				</BarChart>
			</ChartContainer>
		</ChartFigure>
	);
}

const loadConfig = {
	first: { color: 'var(--ink-tertiary)', label: 'Run 1 (01:05)' },
	second: { color: 'var(--ink)', label: 'Run 2 (01:11)' },
} satisfies ChartConfig;

/** Load stage in seconds, from the `full` rows of benchmarks/20261229-010550.txt (`first`) and benchmarks/20261229-011154.txt (`second`) in peru-ruc-lookup. */
const loadData = [
	{ first: 49.89, second: 48.405, workers: '1' },
	{ first: 48.171, second: 48.029, workers: '2' },
	{ first: 46.425, second: 46.677, workers: '4' },
];

/** The load stage alone, in both runs. The axis starts at zero so a small difference looks small. */
export function LoadTimeChart() {
	return (
		<ChartFigure
			description={`Only the load stage, in two separate runs on December 29, 2026. The axis starts at zero. ${ENVIRONMENT}`}
			meta='one run · lower is better'
			title='Load time (s) vs. workers'
		>
			<ChartContainer className='aspect-auto h-64 w-full sm:h-72' config={loadConfig}>
				<BarChart accessibilityLayer barGap={2} data={loadData} margin={{ left: 0, right: 8, top: 8 }} maxBarSize={72}>
					<CartesianGrid vertical={false} />
					<XAxis axisLine={false} dataKey='workers' tickFormatter={workersLabel} tickLine={false} tickMargin={8} />
					<YAxis axisLine={false} domain={[0, 'auto']} tickLine={false} tickMargin={4} width={36} />
					<ChartTooltip content={<ChartTooltipContent labelFormatter={workersLabel} valueFormatter={seconds} />} />
					<Bar dataKey='first' fill='var(--color-first)' radius={[2, 2, 0, 0]} />
					<Bar dataKey='second' fill='var(--color-second)' radius={[2, 2, 0, 0]} />
					{legend}
				</BarChart>
			</ChartContainer>
		</ChartFigure>
	);
}
