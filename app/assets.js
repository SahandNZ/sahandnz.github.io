export const base = process.env.BASE_PATH || ''
const assets = base + '/assets'
export const branding = (file) => assets + '/branding/' + file
export const icons = assets + '/icons/'
export const images = assets + '/images/'
export const portrait = images + 'profile/headshot.webp'
export const resume = base + '/documents/sahand-nazarzadeh-cv.pdf'
export const portraitSmall = images + 'profile/headshot-320.webp'
export const socialPreview = images + 'social/og-image.jpg'
export function projectImage(slug) {
  const path = images + 'projects/' + slug
  return { src: path + '.jpg', srcSet: `${path}.webp 800w, ${path}.jpg 1280w` }
}
