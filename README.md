# 力量日记

用浏览器记录力量训练，按日期查看动作和组数，回顾主要肌群分布和同一动作的表现。动作库涵盖常见的上肢、下肢和核心训练，可按部位筛选，或搜索动作名、肌群和器械。点开可查看示范、主要及协同肌群、人体高亮图和练习要点。

[打开在线力量日记](https://duoduoart.github.io/strength-journal/)

## 本地使用

在项目目录运行以下命令，再打开 [本地力量日记](http://127.0.0.1:8765/)。

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

网页所需的脚本、样式和图片都在仓库中。也可以用静态站点托管服务从仓库根目录提供 `index.html`。

## GitHub Pages

把根目录文件推送到 `main` 后，在仓库的 **Settings → Pages** 将发布方式设为 **Deploy from a branch**，选择 `main` 和 `/(root)`。个人 GitHub Free 可通过公开仓库启用 Pages，个人私有仓库需要支持 Pages 的套餐。发布的个人 Pages 站点可公开访问。 [GitHub Pages 发布设置](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 训练数据与备份

- 初次使用时日志为空。通过「新增训练」录入动作，或在「数据备份」中导入已有的力量日记 JSON。
- 训练数据保存在当前浏览器的本地存储中。建议使用同一浏览器和网址，换电脑、浏览器或网址时，通过导出和导入转移记录。
- 备份文件含完整训练记录，请保存在你自己的设备上。清除该网站的浏览器数据也会清除本地训练日志。

## 动作素材

插图采用 CC0，真人动作片段采用 CC BY-SA 4.0。WebP 文件随仓库和站点一起发布，播放时由本站提供。各文件的作者、修改和来源见素材说明。 [插图来源](exercise-media/SOURCE.md) · [真人动图来源](exercise-media/WGER-SOURCES.md)

人体图和区域数据来自采用 MIT 许可的 MuscleMap。颜色标出每套示范的主要肌群和协同部位。 [人体图来源](muscle-media/SOURCE.md)
