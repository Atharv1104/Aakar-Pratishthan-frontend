import React, { useState } from 'react';
import apiClient from '../../utils/apiClients';
import styles from '../../CSS/Admin/addnews.module.css'; // Assuming you use this

// The component *only* needs 'onEventAdded' prop
const AddEvent = ({ onEventAdded }) => {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [location, setLocation] = useState('');
  const [image, setImage] = useState(null);
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    const formData = new FormData();
    // Send both legacy flat keys and nested bilingual keys
    // to stay compatible with different backend payload expectations.
    formData.append('title', title);
    formData.append('title[en]', title);
    formData.append('title[mr]', title);

    formData.append('date', date);
    formData.append('eventDate', date);

    formData.append('location', location);
    formData.append('location[en]', location);
    formData.append('location[mr]', location);

    formData.append('description', description);
    formData.append('description[en]', description);
    formData.append('description[mr]', description);

    if (image) {
      formData.append('image', image);
      formData.append('images', image);
    }

    try {
      const res = await apiClient('/events', {
        method: 'POST',
        body: formData,
        // apiClient will NOT set Content-Type for FormData, which is correct
      });

      if (!res.ok) {
        const contentType = res.headers.get('content-type') || '';
        const errData = contentType.includes('application/json')
          ? await res.json().catch(() => ({}))
          : { message: await res.text().catch(() => '') };

        const errorMessage =
          errData?.message ||
          errData?.error ||
          (Array.isArray(errData?.errors) ? errData.errors.map((e) => e.msg || e.message).join(', ') : '') ||
          'Failed to create event';

        throw new Error(errorMessage);
      }

      // We don't need the response data
      // const newEvent = await res.json(); 

      // THIS IS THE BIG FIX:
      // Just call the prop to signal "I am done".
      // We do NOT pass any data back,
      // because the parent (events.jsx) is just going to re-fetch.
      onEventAdded(); 
      
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.addNewsForm}>
      <h2>Add New Event</h2>
      
      <div className={styles.formGroup}>
        <label htmlFor="title">Event Title:</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="date">Event Date:</label>
        <input
          id="date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="location">Event Location:</label>
        <input
          id="location"
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          required
        />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="description">Description:</label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="image">Event Image:</label>
        <input
          id="image"
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
        />
      </div>
      
      <button type="submit" disabled={submitting} className={styles.submitButton}>
        {submitting ? 'Adding...' : 'Add Event'}
      </button>
      
      {error && <p className={styles.errorMessage}>{error}</p>}
    </form>
  );
};

export default AddEvent;