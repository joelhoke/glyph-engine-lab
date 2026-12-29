// Compiled alongside the original editor so both entry points share one renderer.
import { Asset } from './src/geometry'
import { scaleRoute, starter } from './src/model'
import { Viewer } from './src/viewer'

export function createPreview(host) {
  const asset = new Asset()
  let viewer
  let project
  let previous
  let moved = false
  try {
    viewer = new Viewer(host, asset, () => { moved = true }, () => {})
  } catch (error) {
    asset.dispose()
    throw error
  }
  const appearance = matchMedia('(prefers-color-scheme: dark)')
  function applyTheme() {
    const theme = appearance.matches ? 'dark' : 'light'
    asset.setTheme(theme)
    viewer.setTheme(theme)
  }
  applyTheme()
  appearance.addEventListener('change', applyTheme)
  return {
    camera() { return moved ? viewer.cameraState() : undefined },
    update(settings) {
      if (settings.family !== previous?.family || settings.count !== previous?.count || settings.routeLength !== previous?.routeLength) {
        project = { ...starter(settings.family), count: settings.count }
        project.route = scaleRoute(project, settings.routeLength)
        asset.update(project)
        viewer.update()
      }
      if (settings.view !== previous?.view) {
        viewer.view(settings.view, project)
        moved = false
      }
      previous = settings
    },
    dispose() {
      appearance.removeEventListener('change', applyTheme)
      viewer.dispose()
      asset.dispose()
    },
  }
}
