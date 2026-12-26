'use client';

import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts';
import { ChartFigure } from '@/components/shared/ChartFigure';
import { type ChartConfig, ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';

const legend = <ChartLegend content={<ChartLegendContent />} />;

const scalingConfig = {
	create: { color: 'var(--ink-tertiary)', label: 'createEngine' },
	evaluate: { color: 'var(--ink)', label: 'evaluate' },
} satisfies ChartConfig;

/** Medians in microseconds, from the Performance section of the rulix README (v0.1.0). */
const scalingData = [
	{ create: 7.5, evaluate: 0.66, rules: '10' },
	{ create: 66, evaluate: 10, rules: '100' },
	{ create: 695, evaluate: 119, rules: '1,000' },
];

/** Time to create an engine and to evaluate it once against the number of rules. Log scale, because the values span three orders of magnitude. */
export function EngineScalingChart() {
	return (
		<ChartFigure
			description='Logarithmic scale: each line of the grid is ten times the one below. Bun 1.4.2 on an Apple M2, median of seven runs.'
			meta='median · lower is better'
			title='@rulix/core · time (µs) vs. rules'
		>
			<ChartContainer className='aspect-auto h-64 w-full sm:h-72' config={scalingConfig}>
				<LineChart accessibilityLayer data={scalingData} margin={{ left: 0, right: 8, top: 8 }}>
					<CartesianGrid vertical={false} />
					<XAxis axisLine={false} dataKey='rules' padding={{ left: 24, right: 24 }} tickLine={false} tickMargin={8} />
					<YAxis axisLine={false} domain={[0.1, 1000]} scale='log' tickFormatter={(value: number) => value.toLocaleString('en-US')} tickLine={false} tickMargin={4} ticks={[0.1, 1, 10, 100, 1000]} width={44} />
					<ChartTooltip content={<ChartTooltipContent labelFormatter={label => `${label} rules`} valueFormatter={value => `${value} µs`} />} />
					<Line dataKey='create' dot={{ fill: 'var(--background)', r: 2.5 }} stroke='var(--color-create)' strokeDasharray='6 4' strokeWidth={1.5} type='linear' />
					<Line dataKey='evaluate' dot={{ fill: 'var(--background)', r: 2.5 }} stroke='var(--color-evaluate)' strokeWidth={1.5} type='linear' />
					{legend}
				</LineChart>
			</ChartContainer>
		</ChartFigure>
	);
}

const validationConfig = {
	rulesOnly: { color: 'var(--ink-tertiary)', label: 'Rules only' },
	validated: { color: 'var(--ink)', label: 'With parseFacts' },
} satisfies ChartConfig;

/** Medians in milliseconds, from the industry examples of the rulix README (v0.1.0). */
const validationData = [
	{ rulesOnly: 0.7, scenario: '5,000 products', validated: 2 },
	{ rulesOnly: 0.6, scenario: '2,000 tickets', validated: 3.5 },
];

/** The same batch evaluated with and without validating its facts first. */
export function ValidationCostChart() {
	return (
		<ChartFigure
			description='Two batches from the industry examples in the repository. Each ticket has 10 messages, and all of them are validated. Bun 1.4.2 on an Apple M2, median of 201 runs.'
			meta='median · lower is better'
			title='Whole batch, with and without validation (ms)'
		>
			<ChartContainer className='aspect-auto h-64 w-full sm:h-72' config={validationConfig}>
				<BarChart accessibilityLayer barGap={2} data={validationData} margin={{ left: 0, right: 8, top: 8 }} maxBarSize={72}>
					<CartesianGrid vertical={false} />
					<XAxis axisLine={false} dataKey='scenario' tickLine={false} tickMargin={8} />
					<YAxis axisLine={false} tickLine={false} tickMargin={4} width={36} />
					<ChartTooltip content={<ChartTooltipContent valueFormatter={value => `${value} ms`} />} />
					<Bar dataKey='rulesOnly' fill='var(--color-rulesOnly)' radius={[2, 2, 0, 0]} />
					<Bar dataKey='validated' fill='var(--color-validated)' radius={[2, 2, 0, 0]} />
					{legend}
				</BarChart>
			</ChartContainer>
		</ChartFigure>
	);
}
