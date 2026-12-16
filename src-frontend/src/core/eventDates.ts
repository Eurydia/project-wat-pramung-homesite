import { DateTime } from 'luxon'

const thaiCalendar = {
  locale: 'th-TH',
  outputCalendar: 'buddhist',
  zone: 'utc',
}

const yearFormat = { year: 'numeric', era: 'short' } as const

export function getToday() {
  return DateTime.now().setZone('Asia/Bangkok').toFormat('yyyy-MM-dd')
}

export function getYearLabel(year: string) {
  return DateTime.fromISO(year, thaiCalendar).toLocaleString(yearFormat)
}

export function getMonthLabel(month: string) {
  return DateTime.fromISO(month, thaiCalendar).toLocaleString({
    month: 'long',
    ...yearFormat,
  })
}

export function getMonthWeeks(month: string) {
  const first = DateTime.fromISO(month, { zone: 'utc' })
  if (!first.isValid) return []

  const firstWeekday = first.weekday % 7
  const daysInMonth = first.daysInMonth
  const weekCount = Math.ceil((firstWeekday + daysInMonth) / 7)

  return Array.from({ length: weekCount }, (_, week) =>
    Array.from({ length: 7 }, (_, weekday) => {
      const day = week * 7 + weekday - firstWeekday + 1
      return day >= 1 && day <= daysInMonth ? day : null
    }),
  )
}

export function getEventDateLabel(day: string) {
  return DateTime.fromISO(day, thaiCalendar).toLocaleString({
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    ...yearFormat,
  })
}

export function getEventDay(date: string) {
  const day = DateTime.fromISO(date, thaiCalendar)

  return {
    number: day.day,
    weekday: day.toLocaleString({ weekday: 'long' }),
  }
}
