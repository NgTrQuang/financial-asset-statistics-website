import React from 'react'
import { today, daysAgo } from '../utils/date.js'

/**
 * DatePicker component – lets the user select a start and end date.
 * @param {{ startDate: string, endDate: string, onStartChange: Function, onEndChange: Function }} props
 */
function DatePicker({ startDate, endDate, onStartChange, onEndChange }) {
  const maxDate = today()
  const defaultStart = daysAgo(365)

  return (
    <div className="date-picker">
      <div className="date-field">
        <label htmlFor="start-date">Start Date</label>
        <input
          id="start-date"
          type="date"
          value={startDate}
          max={maxDate}
          placeholder={defaultStart}
          onChange={(e) => onStartChange(e.target.value)}
        />
      </div>
      <div className="date-field">
        <label htmlFor="end-date">End Date</label>
        <input
          id="end-date"
          type="date"
          value={endDate}
          max={maxDate}
          onChange={(e) => onEndChange(e.target.value)}
        />
      </div>
    </div>
  )
}

export default DatePicker
