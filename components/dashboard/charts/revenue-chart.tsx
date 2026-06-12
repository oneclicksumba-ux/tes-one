import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'

const data = [
  { month: 'Jan', revenue: 4000, target: 5000 },
  { month: 'Feb', revenue: 3800, target: 5000 },
  { month: 'Mar', revenue: 4500, target: 5000 },
  { month: 'Apr', revenue: 5200, target: 5000 },
  { month: 'May', revenue: 5800, target: 5000 },
  { month: 'Jun', revenue: 6500, target: 6000 },
]

export function RevenueChart() {
  return (
    <div className="bg-card border border-border/50 rounded-xl p-6 shadow-sm">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground">Revenue Overview</h3>
        <p className="text-sm text-muted-foreground mt-1">Monthly revenue vs target</p>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--color-border))" />
          <XAxis dataKey="month" stroke="hsl(var(--color-muted-foreground))" />
          <YAxis stroke="hsl(var(--color-muted-foreground))" />
          <Tooltip
            contentStyle={{
              backgroundColor: 'hsl(var(--color-card))',
              border: '1px solid hsl(var(--color-border))',
              borderRadius: '8px',
            }}
            cursor={{ fill: 'hsl(var(--color-primary) / 0.05)' }}
          />
          <Legend />
          <Bar dataKey="revenue" fill="hsl(var(--color-primary))" radius={[8, 8, 0, 0]} />
          <Bar dataKey="target" fill="hsl(var(--color-muted))" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
