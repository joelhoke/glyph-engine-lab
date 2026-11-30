import PortfolioExperience from '../components/PortfolioExperience'
import { buildHomeGalleryProjects } from '../components/gallery/galleryCatalog'

export default function Home() {
  return <PortfolioExperience galleryProjects={buildHomeGalleryProjects()} />
}
