import { useState } from 'react'

function SpaceBookingPage() {
  const [formData, setFormData] = useState({
    space: '',
    date: '',
    startTime: '',
    endTime: '',
  })

  const [message, setMessage] = useState('')

  function handleChange(event) {
    const { name, value } = event.target

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (formData.endTime <= formData.startTime) {
      setMessage('End time must be later than start time.')
      return
    }

    setMessage('Your booking details have been submitted successfully.')
  }

  return (
    <main>
      <h1>Book a Library Space</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="space">Select a Space</label>
        <select
          id="space"
          name="space"
          value={formData.space}
          onChange={handleChange}
          required
        >
          <option value="">Choose a space</option>
          <option value="Study Room 1">Study Room 1</option>
          <option value="Study Room 2">Study Room 2</option>
          <option value="Meeting Room">Meeting Room</option>
          <option value="Computer Lab">Computer Lab</option>
        </select>

        <label htmlFor="date">Booking Date</label>
        <input
          id="date"
          name="date"
          type="date"
          value={formData.date}
          onChange={handleChange}
          required
        />

        <label htmlFor="startTime">Start Time</label>
        <input
          id="startTime"
          name="startTime"
          type="time"
          value={formData.startTime}
          onChange={handleChange}
          required
        />

        <label htmlFor="endTime">End Time</label>
        <input
          id="endTime"
          name="endTime"
          type="time"
          value={formData.endTime}
          onChange={handleChange}
          required
        />

        <button type="submit">Submit Booking</button>
      </form>

      {message && <p role="status">{message}</p>}
    </main>
  )
}

export default SpaceBookingPage