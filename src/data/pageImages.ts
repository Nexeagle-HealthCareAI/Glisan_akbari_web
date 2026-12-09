import { SERVICE_IMAGES, type CareImage } from './serviceImages';

/** Approved topic artwork reused for the five department heroes. */
export const DEPARTMENT_HERO_IMAGES: Record<string, CareImage> = {
  urology: SERVICE_IMAGES['srv-1'],
  ent: SERVICE_IMAGES['ent-3'],
  'general-medicine': SERVICE_IMAGES['medicine-5'],
  anesthesiology: SERVICE_IMAGES['anaesthesia-1'],
  neurology: SERVICE_IMAGES['neurology-2'],
};

const careSpaceImage = (name: string, alt: string): CareImage => ({
  src: `/media/care-spaces/${name}.webp`,
  srcSet: `/media/care-spaces/${name}-480.webp 480w, /media/care-spaces/${name}-800.webp 800w, /media/care-spaces/${name}.webp 1200w`,
  width: 1200,
  height: 800,
  alt,
});

/** Concept illustrations, not photographs of the hospital's facilities or team. */
export const DOCTORS_HERO_IMAGE = careSpaceImage('doctors-consultation',
  '3D illustration of a patient discussing care with a team of medical professionals');

/**
 * Dr. Noori's master portrait (transparent cutout for the coloured doctor cards).
 * One base file name, reused everywhere, with smaller size-suffixed copies.
 */
export const DOCTOR_PORTRAIT_BASE = '/media/dr-md-taquedis-noori-urologist-purnia';
export const DOCTOR_PORTRAIT_ALT = 'Dr. Md Taquedis Noori, Urologist, Glisan Akbari Hospital, Purnia';
export const DOCTOR_PORTRAIT_IMAGE: CareImage = {
  src: `${DOCTOR_PORTRAIT_BASE}.webp`,
  srcSet: `${DOCTOR_PORTRAIT_BASE}-160w.webp 160w, ${DOCTOR_PORTRAIT_BASE}-400w.webp 400w, ${DOCTOR_PORTRAIT_BASE}.webp 800w`,
  width: 800, height: 1000, alt: DOCTOR_PORTRAIT_ALT,
};
/** White-background version for schema, Google Business Profile and other places that cannot show transparency. */
export const DOCTOR_PORTRAIT_WHITE = { src: `${DOCTOR_PORTRAIT_BASE}-white.jpg`, width: 800, height: 1000 };
/** 1200x630 landscape crop of the white version, used as the doctor profile's share image. */
export const DOCTOR_SHARE_IMAGE = {
  src: `${DOCTOR_PORTRAIT_BASE}-share.jpg`, width: 1200, height: 630,
  alt: 'Dr. Md Taquedis Noori, Urologist at Glisan Akbari Super Speciality Hospital, Purnia',
};

export const FACILITY_IMAGES: Record<string, CareImage> = {
  emergency: SERVICE_IMAGES['anaesthesia-5'],
  icu: careSpaceImage('icu', '3D concept illustration of an ICU bed with a ventilator and bedside monitoring equipment'),
  hdu: careSpaceImage('hdu', '3D concept illustration of a monitored hospital bed and bedside vital signs screen'),
  'private-rooms': careSpaceImage('private-room', '3D concept illustration of a private hospital room with a bed and family seating'),
};
