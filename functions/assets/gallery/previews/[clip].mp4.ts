import { parseRangeHeader } from '../../../lib/protectedShared'

// Pages serves static assets in full. Safari probes MP4s with bytes=0-1
// before requesting the rest. Handle that probe at the original asset URL.
export const onRequest: PagesFunction = async ({ request, next }) => {
  const asset = await next()
  if (asset.status !== 200 || asset.headers.get('Content-Type') !== 'video/mp4') return asset

  const headers = new Headers(asset.headers)
  headers.set('Accept-Ranges', 'bytes')
  const rangeHeader = request.headers.get('Range')
  const validator = request.headers.get('If-Range')
  const matchesValidator = !validator || validator === headers.get('Last-Modified') ||
    (!validator.startsWith('W/') && validator === headers.get('ETag'))
  if (request.method !== 'GET' || !rangeHeader?.trim() || !matchesValidator) {
    return new Response(asset.body, { status: asset.status, headers })
  }

  // Gallery teasers are small, static clips. A chunked origin response may
  // omit Content-Length, so calculate offsets from the actual representation.
  const clip = await asset.blob()
  const range = parseRangeHeader(rangeHeader, clip.size)
  if (range.kind !== 'range') {
    headers.set('Content-Range', `bytes */${clip.size}`)
    headers.set('Content-Length', '0')
    return new Response(null, { status: 416, headers })
  }

  headers.set('Content-Range', `bytes ${range.start}-${range.end}/${clip.size}`)
  headers.set('Content-Length', String(range.end - range.start + 1))
  return new Response(clip.slice(range.start, range.end + 1), { status: 206, headers })
}
