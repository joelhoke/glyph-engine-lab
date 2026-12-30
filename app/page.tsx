import PortfolioExperience from '../components/PortfolioExperience'
import { buildHomeGalleryProjects } from '../components/gallery/galleryCatalog'
import GalleryPosterStyles from '../components/gallery/GalleryPosterStyles'

export default function Home() {
  const projects = buildHomeGalleryProjects()
  return <>
    <GalleryPosterStyles projects={projects} />
    <PortfolioExperience galleryProjects={projects} />
  </>
}
