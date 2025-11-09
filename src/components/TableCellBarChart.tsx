import { BarChart } from '@mantine/charts';
import { Box } from '@mantine/core';

export interface TableCellBarChartProps {
  data: Array<{ value: number; label?: string; color?: string }>;
  color?: string;
  height?: number;
  width?: number | string;
  withTooltip?: boolean;
  orientation?: 'vertical' | 'horizontal';
}

/**
 * TableCellBarChart - A mini bar chart component designed to fit within table cells.
 * Great for comparing values or showing distributions in a compact format.
 *
 * @example
 * ```tsx
 * <Table.Td>
 *   <TableCellBarChart
 *     data={[
 *       { value: 30, label: 'A' },
 *       { value: 50, label: 'B' },
 *       { value: 20, label: 'C' }
 *     ]}
 *     color="teal"
 *   />
 * </Table.Td>
 * ```
 */
export function TableCellBarChart({
  data,
  color = 'blue',
  height = 40,
  width = '100%',
  withTooltip = true,
  orientation = 'vertical',
}: TableCellBarChartProps) {
  // Transform data to format expected by Mantine BarChart
  const chartData = data.map((item, index) => ({
    label: item.label || index.toString(),
    value: item.value,
    color: item.color || color,
  }));

  return (
    <Box style={{ width, height }}>
      <BarChart
        h={height}
        data={chartData}
        dataKey="label"
        series={[{ name: 'value', color }]}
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
                {payload[0]?.payload?.label}: {payload[0]?.value}
              </div>
            );
          },
        }}
        gridAxis="none"
        orientation={orientation}
      />
    </Box>
  );
}
