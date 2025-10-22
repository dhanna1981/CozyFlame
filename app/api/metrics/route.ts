import { readJSON } from '../../../lib/jsonstore'

export async function GET() {
  try {
    // Load data sources
    const orders = await readJSON('orders.json').catch(() => ({ orders: [] }))
    const newsletter = await readJSON('newsletter.json').catch(() => ({ subscribers: [] }))
    const abandonedCarts = await readJSON('abandoned_carts.json').catch(() => ({ carts: [] }))

    const allOrders = orders.orders || []
    const allSubscribers = newsletter.subscribers || []
    const allAbandonedCarts = abandonedCarts.carts || []

    // Calculate date ranges
    const now = new Date()
    const today = now.toISOString().split('T')[0]
    const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)

    // Helper to filter by date
    const isToday = (dateStr: string) => dateStr?.startsWith(today)
    const isYesterday = (dateStr: string) => dateStr?.startsWith(yesterday)
    const isThisWeek = (dateStr: string) => new Date(dateStr) >= weekAgo

    // ORDER METRICS
    const todayOrders = allOrders.filter((o: any) => isToday(o.createdAt))
    const yesterdayOrders = allOrders.filter((o: any) => isYesterday(o.createdAt))
    const weekOrders = allOrders.filter((o: any) => isThisWeek(o.createdAt))

    const todayRevenue = todayOrders.reduce((sum: number, o: any) => sum + (o.totalCents || 0), 0) / 100
    const weekRevenue = weekOrders.reduce((sum: number, o: any) => sum + (o.totalCents || 0), 0) / 100
    const totalRevenue = allOrders.reduce((sum: number, o: any) => sum + (o.totalCents || 0), 0) / 100

    // PROFIT CALCULATION (simplified - using avg 60% margin)
    const profitMargin = 0.60 // Avg across bundles per MILLION_DOLLAR_PLAN
    const todayProfit = todayRevenue * profitMargin
    const weekProfit = weekRevenue * profitMargin
    const totalProfit = totalRevenue * profitMargin

    // EMAIL METRICS
    const todaySubscribers = allSubscribers.filter((s: any) => isToday(s.createdAt))
    const weekSubscribers = allSubscribers.filter((s: any) => isThisWeek(s.createdAt))

    // CART METRICS
    const activeAbandonedCarts = allAbandonedCarts.filter((c: any) => !c.recovered)
    const todayAbandoned = allAbandonedCarts.filter((c: any) => isToday(c.createdAt))
    const recoveredCarts = allAbandonedCarts.filter((c: any) => c.recovered)
    const recoveryRate = allAbandonedCarts.length > 0 
      ? (recoveredCarts.length / allAbandonedCarts.length * 100).toFixed(1)
      : '0.0'

    // CONVERSION METRICS (simplified)
    const emailCaptureRate = '12%' // Would need visitor tracking
    const conversionRate = allSubscribers.length > 0 
      ? ((allOrders.length / allSubscribers.length) * 100).toFixed(2)
      : '0.00'

    // AOV (Average Order Value)
    const aov = allOrders.length > 0 ? (totalRevenue / allOrders.length).toFixed(2) : '0.00'

    // GOAL TRACKING
    const targetProfit = 1000000 // $1M goal
    const progressPercent = ((totalProfit / targetProfit) * 100).toFixed(2)
    const daysRemaining = Math.ceil((new Date('2025-12-25').getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
    const dailyProfitNeeded = daysRemaining > 0 ? ((targetProfit - totalProfit) / daysRemaining).toFixed(2) : '0.00'
    const currentDailyAvg = weekOrders.length > 0 ? (weekProfit / 7).toFixed(2) : '0.00'

    // ROAS CALCULATION (would need ad spend data)
    const mockAdSpend = 500 // Placeholder for Phase 1 test
    const roas = mockAdSpend > 0 ? (todayRevenue / mockAdSpend).toFixed(2) : 'N/A'

    return Response.json({
      success: true,
      date: now.toISOString(),
      
      // Today's Performance
      today: {
        orders: todayOrders.length,
        revenue: todayRevenue.toFixed(2),
        profit: todayProfit.toFixed(2),
        emailCaptures: todaySubscribers.length,
        abandonedCarts: todayAbandoned.length,
      },

      // Week Performance
      week: {
        orders: weekOrders.length,
        revenue: weekRevenue.toFixed(2),
        profit: weekProfit.toFixed(2),
        emailCaptures: weekSubscribers.length,
        avgDailyProfit: currentDailyAvg,
      },

      // All-Time Totals
      allTime: {
        orders: allOrders.length,
        revenue: totalRevenue.toFixed(2),
        profit: totalProfit.toFixed(2),
        subscribers: allSubscribers.length,
        aov,
      },

      // Conversion Metrics
      metrics: {
        conversionRate: `${conversionRate}%`,
        emailCaptureRate,
        cartRecoveryRate: `${recoveryRate}%`,
        activeAbandonedCarts: activeAbandonedCarts.length,
        roas,
      },

      // Goal Progress
      goal: {
        target: targetProfit,
        current: totalProfit.toFixed(2),
        remaining: (targetProfit - totalProfit).toFixed(2),
        progress: `${progressPercent}%`,
        daysRemaining,
        dailyProfitNeeded,
        onTrack: parseFloat(currentDailyAvg) >= parseFloat(dailyProfitNeeded),
      },

      // Recent Orders (last 10)
      recentOrders: allOrders
        .sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 10)
        .map((o: any) => ({
          orderId: o.orderId,
          total: (o.totalCents / 100).toFixed(2),
          items: o.items?.length || 0,
          createdAt: o.createdAt,
        })),
    })
  } catch (error) {
    console.error('Metrics fetch error:', error)
    return Response.json({ error: 'Server error' }, { status: 500 })
  }
}
