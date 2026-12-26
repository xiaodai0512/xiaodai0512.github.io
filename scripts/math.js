const katex = require('katex')
hexo.extend.filter.register('before_post_render', data => {
  if (!data.math) return data
  data.inlineMath = []
  const formula = /^ *\$\$[ \t]*\r?\n([\s\S]*?)\r?\n *\$\$[ \t]*\r?$|\$([^$\n]+)\$/gm
  data.content = data.content.replace(formula, (_, block, inline) => {
    const html = katex.renderToString(block ?? inline, {
      output: 'mathml', displayMode: block !== undefined
    })
    const index = data.inlineMath.push(html) - 1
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
