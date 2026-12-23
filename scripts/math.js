const katex = require('katex')
hexo.extend.filter.register('before_post_render', data => {
  if (!data.math) return data
  data.inlineMath = []
  data.content = data.content.replace(/\$([^$\n]+)\$/g, (_, tex) => {
    const index = data.inlineMath.push(katex.renderToString(tex, {output: 'mathml'})) - 1
    return 'XDINLINEFORMULA' + index + 'END'
  })
  return data
})
hexo.extend.filter.register('after_post_render', data => {
  if (data.inlineMath) {
    data.content = data.content.replace(/XDINLINEFORMULA(\d+)END/g, (_, i) => data.inlineMath[i])
    delete data.inlineMath
  }
  return data
})
