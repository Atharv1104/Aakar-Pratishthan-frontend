import React, { useState } from 'react';
import apiClient from '../../utils/apiClients';
import styles from '../../CSS/Admin/addnews.module.css';

const AddEvent = ({ onEventAdded }) => {
  const [titleMr, setTitleMr] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [descriptionMr, setDescriptionMr] = useState('');
  const [descriptionEn, setDescriptionEn] = useState('');
  const [locationMr, setLocationMr] = useState('');
  const [locationEn, setLocationEn] = useState('');
  const [category, setCategory] = useState('Community');
  const [date, setDate] = useState('');
  const [images, setImages] = useState([]);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    const formData = new FormData();

    formData.append('title_mr', titleMr);
    formData.append('title_en', titleEn);
    formData.append('description_mr', descriptionMr);
    formData.append('description_en', descriptionEn);
    formData.append('location_mr', locationMr);
    formData.append('location_en', locationEn);
    formData.append('category', category);
    formData.append('date', date);

    // IMPORTANT: match backend "images"
    for (let i = 0; i < images.length; i++) {
      formData.append('images', images[i]);
    }

    try {
      const res = await apiClient('/events', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({
          message: 'Failed to create event'
        }));
        throw new Error(errData.message);
      }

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

      <input
        type="text"
        placeholder="Title (Marathi)"
        value={titleMr}
        onChange={(e) => setTitleMr(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Title (English)"
        value={titleEn}
        onChange={(e) => setTitleEn(e.target.value)}
      />

      <input
        type="text"
        placeholder="Location (Marathi)"
        value={locationMr}
        onChange={(e) => setLocationMr(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Location (English)"
        value={locationEn}
        onChange={(e) => setLocationEn(e.target.value)}
      />

      <textarea
        placeholder="Description (Marathi)"
        value={descriptionMr}
        onChange={(e) => setDescriptionMr(e.target.value)}
        required
      />

      <textarea
        placeholder="Description (English)"
        value={descriptionEn}
        onChange={(e) => setDescriptionEn(e.target.value)}
      />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        required
      />

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="Educational">Educational</option>
        <option value="Sports">Sports</option>
        <option value="Awards">Awards</option>
        <option value="Community">Community</option>
        <option value="Other">Other</option>
      </select>

      <input
        type="file"
        multiple
        accept="image/*"
        onChange={(e) => setImages(e.target.files)}
      />

      <button type="submit" disabled={submitting}>
        {submitting ? 'Adding...' : 'Add Event'}
      </button>

      {error && <p className={styles.errorMessage}>{error}</p>}
    </form>
  );
};

export default AddEvent;