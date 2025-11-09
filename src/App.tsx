import { MantineProvider, Table, Container, Title, Text, Badge, Group, Stack, Paper } from '@mantine/core';
import { TableCellSparkline, TableCellBarChart, TableCellAreaChart } from './components';
import '@mantine/core/styles.css';
import '@mantine/charts/styles.css';

interface StockData {
  symbol: string;
  company: string;
  price: number;
  change: number;
  trend: Array<{ value: number }>;
  volume: Array<{ value: number; label: string }>;
  monthlyPerformance: Array<{ value: number }>;
}

const stockData: StockData[] = [
  {
    symbol: 'AAPL',
    company: 'Apple Inc.',
    price: 178.25,
    change: 2.5,
    trend: [
      { value: 170 },
      { value: 172 },
      { value: 168 },
      { value: 175 },
      { value: 173 },
      { value: 176 },
      { value: 178 },
    ],
    volume: [
      { value: 45, label: 'Mon' },
      { value: 52, label: 'Tue' },
      { value: 38, label: 'Wed' },
      { value: 65, label: 'Thu' },
      { value: 48, label: 'Fri' },
    ],
    monthlyPerformance: [
      { value: 165 },
      { value: 168 },
      { value: 172 },
      { value: 170 },
      { value: 175 },
      { value: 178 },
    ],
  },
  {
    symbol: 'GOOGL',
    company: 'Alphabet Inc.',
    price: 142.80,
    change: -1.2,
    trend: [
      { value: 145 },
      { value: 144 },
      { value: 146 },
      { value: 143 },
      { value: 142 },
      { value: 141 },
      { value: 142.8 },
    ],
    volume: [
      { value: 32, label: 'Mon' },
      { value: 38, label: 'Tue' },
      { value: 35, label: 'Wed' },
      { value: 42, label: 'Thu' },
      { value: 30, label: 'Fri' },
    ],
    monthlyPerformance: [
      { value: 148 },
      { value: 146 },
      { value: 145 },
      { value: 144 },
      { value: 143 },
      { value: 142.8 },
    ],
  },
  {
    symbol: 'MSFT',
    company: 'Microsoft Corp.',
    price: 415.50,
    change: 5.8,
    trend: [
      { value: 405 },
      { value: 408 },
      { value: 410 },
      { value: 407 },
      { value: 412 },
      { value: 413 },
      { value: 415.5 },
    ],
    volume: [
      { value: 28, label: 'Mon' },
      { value: 35, label: 'Tue' },
      { value: 32, label: 'Wed' },
      { value: 40, label: 'Thu' },
      { value: 36, label: 'Fri' },
    ],
    monthlyPerformance: [
      { value: 395 },
      { value: 400 },
      { value: 405 },
      { value: 408 },
      { value: 412 },
      { value: 415.5 },
    ],
  },
  {
    symbol: 'TSLA',
    company: 'Tesla Inc.',
    price: 248.30,
    change: 8.5,
    trend: [
      { value: 230 },
      { value: 235 },
      { value: 240 },
      { value: 238 },
      { value: 242 },
      { value: 245 },
      { value: 248.3 },
    ],
    volume: [
      { value: 68, label: 'Mon' },
      { value: 72, label: 'Tue' },
      { value: 65, label: 'Wed' },
      { value: 78, label: 'Thu' },
      { value: 70, label: 'Fri' },
    ],
    monthlyPerformance: [
      { value: 220 },
      { value: 228 },
      { value: 235 },
      { value: 238 },
      { value: 242 },
      { value: 248.3 },
    ],
  },
  {
    symbol: 'AMZN',
    company: 'Amazon.com Inc.',
    price: 178.90,
    change: -0.5,
    trend: [
      { value: 180 },
      { value: 179 },
      { value: 181 },
      { value: 178 },
      { value: 179.5 },
      { value: 179 },
      { value: 178.9 },
    ],
    volume: [
      { value: 42, label: 'Mon' },
      { value: 48, label: 'Tue' },
      { value: 45, label: 'Wed' },
      { value: 52, label: 'Thu' },
      { value: 44, label: 'Fri' },
    ],
    monthlyPerformance: [
      { value: 182 },
      { value: 180 },
      { value: 181 },
      { value: 179 },
      { value: 179.5 },
      { value: 178.9 },
    ],
  },
];

function App() {
  return (
    <MantineProvider>
      <Container size="xl" py="xl">
        <Stack gap="xl">
          <div>
            <Title order={1} mb="xs">
              Mantine Table with Chart Components
            </Title>
            <Text c="dimmed" size="lg">
              Extended Mantine v8.3.7 Table with inline charts - similar to AG Grid sparklines
            </Text>
          </div>

          <Paper shadow="sm" p="md" withBorder>
            <Title order={2} size="h3" mb="md">
              Stock Market Dashboard
            </Title>
            <Table.ScrollContainer minWidth={800}>
              <Table verticalSpacing="sm" highlightOnHover>
                <Table.Thead>
                  <Table.Tr>
                    <Table.Th>Symbol</Table.Th>
                    <Table.Th>Company</Table.Th>
                    <Table.Th>Price</Table.Th>
                    <Table.Th>Change</Table.Th>
                    <Table.Th style={{ width: '150px' }}>7-Day Trend</Table.Th>
                    <Table.Th style={{ width: '150px' }}>Weekly Volume</Table.Th>
                    <Table.Th style={{ width: '150px' }}>Monthly Performance</Table.Th>
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {stockData.map((stock) => (
                    <Table.Tr key={stock.symbol}>
                      <Table.Td>
                        <Text fw={700} size="sm">
                          {stock.symbol}
                        </Text>
                      </Table.Td>
                      <Table.Td>
                        <Text size="sm">{stock.company}</Text>
                      </Table.Td>
                      <Table.Td>
                        <Text fw={500} size="sm">
                          ${stock.price.toFixed(2)}
                        </Text>
                      </Table.Td>
                      <Table.Td>
                        <Badge
                          color={stock.change >= 0 ? 'teal' : 'red'}
                          variant="light"
                        >
                          {stock.change >= 0 ? '+' : ''}
                          {stock.change.toFixed(2)}%
                        </Badge>
                      </Table.Td>
                      <Table.Td>
                        <TableCellSparkline
                          data={stock.trend}
                          color={stock.change >= 0 ? 'teal' : 'red'}
                          height={35}
                          width={140}
                        />
                      </Table.Td>
                      <Table.Td>
                        <TableCellBarChart
                          data={stock.volume}
                          color="blue"
                          height={35}
                          width={140}
                        />
                      </Table.Td>
                      <Table.Td>
                        <TableCellAreaChart
                          data={stock.monthlyPerformance}
                          color={stock.change >= 0 ? 'teal' : 'red'}
                          height={35}
                          width={140}
                          fillOpacity={0.3}
                        />
                      </Table.Td>
                    </Table.Tr>
                  ))}
                </Table.Tbody>
              </Table>
            </Table.ScrollContainer>
          </Paper>

          <Paper shadow="sm" p="md" withBorder>
            <Title order={2} size="h3" mb="md">
              Features
            </Title>
            <Stack gap="md">
              <Group gap="xs">
                <Badge color="blue" variant="light">
                  TableCellSparkline
                </Badge>
                <Text size="sm">Compact line charts perfect for showing trends over time</Text>
              </Group>
              <Group gap="xs">
                <Badge color="teal" variant="light">
                  TableCellBarChart
                </Badge>
                <Text size="sm">Mini bar charts for comparing values or distributions</Text>
              </Group>
              <Group gap="xs">
                <Badge color="grape" variant="light">
                  TableCellAreaChart
                </Badge>
                <Text size="sm">Area charts with fill for emphasizing volume or magnitude</Text>
              </Group>
              <Group gap="xs">
                <Badge color="orange" variant="light">
                  Responsive
                </Badge>
                <Text size="sm">All charts are responsive and work with Mantine's Table.ScrollContainer</Text>
              </Group>
              <Group gap="xs">
                <Badge color="pink" variant="light">
                  TypeScript
                </Badge>
                <Text size="sm">Full TypeScript support with comprehensive prop types</Text>
              </Group>
              <Group gap="xs">
                <Badge color="cyan" variant="light">
                  Customizable
                </Badge>
                <Text size="sm">Configure colors, sizes, tooltips, and more</Text>
              </Group>
            </Stack>
          </Paper>
        </Stack>
      </Container>
    </MantineProvider>
  );
}

export default App;
