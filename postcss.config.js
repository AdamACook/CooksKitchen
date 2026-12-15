const autoprefixer = require('autoprefixer')
const postcssPrefixCustomProperties = require('postcss-prefix-custom-properties')

module.exports = {
  plugins: [
    postcssPrefixCustomProperties({
      prefix: 'bs-',
      ignore: [/^--bs-/, /^--bd-/]
    }),
    autoprefixer
  ]
}