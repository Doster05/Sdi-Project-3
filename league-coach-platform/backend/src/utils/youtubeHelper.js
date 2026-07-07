const YOUTUBE_HOSTS = ['www.youtube.com', 'youtube.com', 'youtu.be', 'm.youtube.com']

function extractYoutubeVideoId(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') {
    return null
  }

  let parsed
  try {
    parsed = new URL(rawUrl.trim())
  } catch (error) {
    return null
  }

  if (!YOUTUBE_HOSTS.includes(parsed.hostname)) {
    return null
  }

  if (parsed.hostname === 'youtu.be') {
    const segment = parsed.pathname.replace('/', '')
    return segment.length > 0 ? segment : null
  }

  if (parsed.pathname === '/watch') {
    return parsed.searchParams.get('v')
  }

  if (parsed.pathname.startsWith('/embed/')) {
    return parsed.pathname.split('/embed/')[1] || null
  }

  if (parsed.pathname.startsWith('/shorts/')) {
    return parsed.pathname.split('/shorts/')[1] || null
  }

  return null
}

function isValidYoutubeUrl(rawUrl) {
  return extractYoutubeVideoId(rawUrl) !== null
}

function secondsToTimestampLabel(totalSeconds) {
  const safeSeconds = Number.isFinite(totalSeconds) && totalSeconds > 0 ? Math.floor(totalSeconds) : 0
  const hours = Math.floor(safeSeconds / 3600)
  const minutes = Math.floor((safeSeconds % 3600) / 60)
  const seconds = safeSeconds % 60
  const paddedMinutes = String(minutes).padStart(2, '0')
  const paddedSeconds = String(seconds).padStart(2, '0')

  if (hours > 0) {
    return `${hours}:${paddedMinutes}:${paddedSeconds}`
  }

  return `${minutes}:${paddedSeconds}`
}

module.exports = {
  extractYoutubeVideoId,
  isValidYoutubeUrl,
  secondsToTimestampLabel
}
