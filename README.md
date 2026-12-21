# 小代的博客

在 source/_posts 下新建英文文件名的 Markdown 文件，例如 my-day.md。用 UTF-8 保存，内容示例为

```markdown
---
title: 我的第一篇文章
date: 2026-12-21 13:00:00
---

这里写正文。
```

把日期改为实际写作时间。保存后双击「发布.cmd」，看到 Uploaded 表示推送成功。稍等几分钟，访问 https://xiaodai0512.github.io/ 查看。更新文章也用同样的方式。删除 hello.md 再发布即可撤下示例文章。

仓库公开，文章源文件和历史版本也会公开。未完成的草稿请放在博客目录外。发布脚本会提交所有文章变更。

若在新电脑上使用，安装 Node.js 24 和 Git，克隆仓库后先运行 npm ci。GitHub Pages 从 main 分支的 docs 目录发布。请勿直接编辑 docs，构建时会重新生成。
