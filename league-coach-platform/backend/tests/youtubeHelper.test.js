const { extractYoutubeVideoId, isValidYoutubeUrl, secondsToTimestampLabel } = require('../src/utils/youtubeHelper')

describe('extractYoutubeVideoId', () => {
  test('extracts the video id from a standard watch url', () => {
    expect(extractYoutubeVideoId('https://www.youtube.com/watch?v=abc123XYZ90')).toBe('abc123XYZ90')
  })

  test('extracts the video id from a shortened youtu.be url', () => {
    expect(extractYoutubeVideoId('https://youtu.be/abc123XYZ90')).toBe('abc123XYZ90')
  })

  test('extracts the video id from an embed url', () => {
    expect(extractYoutubeVideoId('https://www.youtube.com/embed/abc123XYZ90')).toBe('abc123XYZ90')
  })

  test('extracts the video id from a shorts url', () => {
    expect(extractYoutubeVideoId('https://www.youtube.com/shorts/abc123XYZ90')).toBe('abc123XYZ90')
  })

  test('returns null for a non youtube url', () => {
    expect(extractYoutubeVideoId('https://www.twitch.tv/somechannel')).toBeNull()
  })

  test('returns null for a malformed url', () => {
    expect(extractYoutubeVideoId('not a url')).toBeNull()
  })

  test('returns null for empty input', () => {
    expect(extractYoutubeVideoId('')).toBeNull()
    expect(extractYoutubeVideoId(undefined)).toBeNull()
  })
})

describe('isValidYoutubeUrl', () => {
  test('returns true for a valid youtube link', () => {
    expect(isValidYoutubeUrl('https://www.youtube.com/watch?v=abc123XYZ90')).toBe(true)
  })

  test('returns false for an invalid link', () => {
    expect(isValidYoutubeUrl('https://vimeo.com/12345')).toBe(false)
  })
})

describe('secondsToTimestampLabel', () => {
  test('formats seconds under an hour as minutes and seconds', () => {
    expect(secondsToTimestampLabel(125)).toBe('2:05')
  })

  test('formats seconds over an hour with hours included', () => {
    expect(secondsToTimestampLabel(3725)).toBe('1:02:05')
  })

  test('handles zero and negative input safely', () => {
    expect(secondsToTimestampLabel(0)).toBe('0:00')
    expect(secondsToTimestampLabel(-10)).toBe('0:00')
  })
})
