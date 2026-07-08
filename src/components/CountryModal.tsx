import { useState, useEffect } from "react";
import type { Trip } from "../types/trip";

interface CountryModalProps {
  countryId: string;
  countryName: string;
  existingTrip: Trip | null;
  onClose: () => void;
  onSave: (trip: Trip) => void;
}

export default function CountryModal({
  countryId,
  countryName,
  existingTrip,
  onClose,
  onSave,
}: CountryModalProps) {
  const [visitDate, setVisitDate] = useState(existingTrip?.visitDate || "");
  const [notes, setNotes] = useState(existingTrip?.notes || "");
  const [photos, setPhotos] = useState<string[]>(existingTrip?.photos || []);

  useEffect(() => {
    setVisitDate(existingTrip?.visitDate || "");
    setNotes(existingTrip?.notes || "");
    setPhotos(existingTrip?.photos || []);
  }, [countryId, existingTrip]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const newPhotoUrls = Array.from(files).map((file) =>
      URL.createObjectURL(file)
    );
    setPhotos((prev) => [...prev, ...newPhotoUrls]);
  };

  const removePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSave = () => {
    const trip: Trip = {
      id: existingTrip?.id || crypto.randomUUID(),
      countryCode: countryId,
      countryName,
      visitDate,
      notes,
      photos,
    };
    onSave(trip);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          ✕
        </button>
        <h2>{countryName}</h2>

        <label className="modal-label">
          Fecha de visita
          <input
            type="date"
            value={visitDate}
            onChange={(e) => setVisitDate(e.target.value)}
            className="modal-input"
          />
        </label>

        <label className="modal-label">
          Notas
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="modal-textarea"
            rows={4}
            placeholder="¿Qué recuerdas de este viaje?"
          />
        </label>

        <label className="modal-label">
          Fotos
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handlePhotoUpload}
            className="modal-input"
          />
        </label>

        {photos.length > 0 && (
          <div className="photo-grid">
            {photos.map((url, index) => (
              <div key={index} className="photo-thumb">
                <img src={url} alt={`Foto ${index + 1}`} />
                <button
                  className="photo-remove-btn"
                  onClick={() => removePhoto(index)}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}

        <button className="modal-save-btn" onClick={handleSave}>
          Guardar
        </button>
      </div>
    </div>
  );
}