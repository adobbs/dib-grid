import { AreaChart } from '@mantine/charts';
import { Box } from '@mantine/core';

export interface TableCellAreaChartProps {
  data: Array<{ value: number; label?: string }>;
  color?: string;
  height?: number;
  width?: number | string;
  withTooltip?: boolean;
  curveType?: 'linear' | 'monotone' | 'natural' | 'step';
  fillOpacity?: number;
}

/**
 * TableCellAreaChart - A mini area chart component designed to fit within table cells.
 * Perfect for showing trends with emphasis on volume or magnitude.
 *
 * @example
 * ```tsx
 * <Table.Td>
 *   <TableCellAreaChart
 *     data={[{ value: 10 }, { value: 20 }, { value: 15 }]}
 *     color="grape"
 *     fillOpacity={0.3}
 *   />
 * </Table.Td>
 * ```
 */
export function TableCellAreaChart({
  data,
  color = 'blue',
  height = 40,
  width = '100%',
  withTooltip = true,
  curveType = 'monotone',
  fillOpacity = 0.2,
}: TableCellAreaChartProps) {
  // Transform data to format expected by Mantine AreaChart
  const chartData = data.map((item, index) => ({
    label: item.label || index.toString(),
    value: item.value,
  }));

  return (
    <Box style={{ width, height }}>
      <AreaChart
        h={height}
        data={chartData}
        dataKey="label"
        series={[{ name: 'value', color }]}
        curveType={curveType}
        withXAxis={false}
        withYAxis={false}
        withTooltip={withTooltip}
        tooltipProps={{
          content: ({ payload }) => {
            if (!payload || payload.length === 0) return null;
            return (
              <div
                style={{
                  background: 'white',
                  padding: '4px 8px',
                  border: '1px solid #ccc',
                  borderRadius: '4px',
                  fontSize: '12px',
                }}
              >
                {payload[0]?.value}
              </div>
            );
          },
        }}
        gridAxis="none"
        fillOpacity={fillOpacity}
      />
    </Box>
  );
}
