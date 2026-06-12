import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'

const data = [
  { day: 'Mon', checkIns: 145, average: 120 },
  { day: 'Tue', checkIns: 167, average: 125 },
  { day: 'Wed', checkIns: 189, average: 128 },
  { day: 'Thu', checkIns: 201, average: 135 },
  { day: 'Fri', checkIns: 234, average: 145 },
  { day: 'Sat', checkIns: 289, average: 160 },
  { day: 'Sun', checkIns: 156, average: 130 },
]

export function CheckInChart() {
  return (
    <div className="bg-card border border-border/50 rounded-xl p-6 shadow-sm">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground">Weekly Check-ins</h3>
        <p className="text-sm text-muted-foreground mt-1">Daily facility visits</p>
      </div>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--color-border))" />
          <XAxis dataKey="day" stroke="hsl(var(--color-muted-foreground))" />
          <YAxis stroke="hsl(var(--color-muted-foreground))" />
          <Tooltip
            contentStyle={{
              backgroundColor: 'hsl(var(--color-card))',
              border: '1px solid hsl(var(--color-border))',
              borderRadius: '8px',
            }}
            cursor={{ stroke: 'hsl(var(--color-primary) / 0.3)' }}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="checkIns"
            stroke="hsl(var(--color-primary))"
            strokeWidth={2}
            dot={{ fill: 'hsl(var(--color-primary))', r: 4 }}
            activeDot={{ r: 6 }}
          />
          <Line
            type="monotone"
            dataKey="average"
            stroke="hsl(var(--color-accent))"
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={{ fill: 'hsl(var(--color-accent))', r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
