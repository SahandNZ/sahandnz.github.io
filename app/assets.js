export const base = process.env.BASE_PATH || ''
const assets = base + '/assets'
export const branding = (file) => assets + '/branding/' + file
export const icons = assets + '/icons/'
export const images = assets + '/images/'
export const portrait = images + 'profile/headshot.webp'
export const resume = base + '/documents/sahand-nazarzadeh-cv.pdf'
