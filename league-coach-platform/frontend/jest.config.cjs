module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/Tests/setupTests.js'],
  testMatch: ['<rootDir>/Tests/**/*.test.jsx', '<rootDir>/Tests/**/*.test.js'],
  moduleNameMapper: {
    '\\.(css)$': 'identity-obj-proxy'
  },
  transform: {
    '^.+\\.jsx?$': 'babel-jest'
  }
}
