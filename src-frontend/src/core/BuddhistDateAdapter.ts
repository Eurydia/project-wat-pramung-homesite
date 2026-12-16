import { AdapterDayjsBuddhist } from '@mui/x-date-pickers/AdapterDayjsBuddhist'
import dayjs from 'dayjs'
import utc from 'dayjs/plugin/utc.js'

dayjs.extend(utc)

export const buddhistDateFieldFormat = 'D MMMM BBBB'

export class BuddhistDateAdapter extends AdapterDayjsBuddhist {
  constructor(options?: ConstructorParameters<typeof AdapterDayjsBuddhist>[0]) {
    super(options)
    const parse = this.parse

    this.parse = (value, format) => {
      const usesMonthName = format === buddhistDateFieldFormat
      const separator =
        format === 'DD/MM/BBBB'
          ? '/'
          : format === 'DD MM BBBB' || usesMonthName
            ? ' '
            : undefined
      if (!separator || value === '') return parse(value, format)

      // Convert the year before checking the date so leap days use the ISO year.
      const [day, month, year, extra] = value.split(separator)
      const buddhistYear = Number(year)
      const isoYear = buddhistYear - 543
      if (
        extra !== undefined ||
        !Number.isInteger(isoYear) ||
        isoYear < 0 ||
        isoYear > 9999 ||
        year !== String(buddhistYear).padStart(4, '0')
      ) {
        return dayjs(NaN)
      }

      const isoMonth = usesMonthName
        ? parse(month, 'MMMM')?.format('MM')
        : month
      const isoDay = usesMonthName ? day.padStart(2, '0') : day
      const isoDate = `${String(isoYear).padStart(4, '0')}-${isoMonth}-${isoDay}`
      const date = dayjs.utc(new Date(`${isoDate}T00:00:00Z`))
      return date.isValid() && date.format('YYYY-MM-DD') === isoDate
        ? date
        : dayjs(NaN)
    }
  }
}
