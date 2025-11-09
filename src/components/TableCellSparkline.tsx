import { LineChart } from '@mantine/charts';
import { Box } from '@mantine/core';

export interface TableCellSparklineProps {
  data: Array<{ value: number; label?: string }>;
  color?: string;
  height?: number;
  width?: number | string;
  strokeWidth?: number;
  withTooltip?: boolean;
  curveType?: 'linear' | 'monotone' | 'natural' | 'step';
}

/**
 * TableCellSparkline - A mini sparkline chart component designed to fit within table cells.
 * Similar to AG Grid sparklines, perfect for showing trends in tabular data.
 *
 * @example
 * ```tsx
 * <Table.Td>
 *   <TableCellSparkline
 *     data={[{ value: 10 }, { value: 20 }, { value: 15 }]}
 *     color="blue"
 *   />
 * </Table.Td>
 * ```
 */
export function TableCellSparkline({
  data,
  color = 'blue',
  height = 40,
  width = '100%',
  strokeWidth = 2,
  withTooltip = true,
  curveType = 'monotone',
}: TableCellSparklineProps) {
  // Transform data to format expected by Mantine LineChart
  const chartData = data.map((item, index) => ({
    ...item,
    label: item.label || index.toString(),
  }));

  return (
    <Box style={{ width, height }}>
      <LineChart
        h={height}
        data={chartData}
        dataKey="label"
        series={[{ name: 'value', color }]}
        curveType={curveType}
        strokeWidth={strokeWidth}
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
      />
    </Box>
  );
}
