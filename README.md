# Bineng Zhong · Guangxi Normal University

这是可直接部署的英文个人学术主页。解压后打开 `index.html` 即可离线预览，不需要安装依赖。论文原文、代码及外部学术主页需要联网访问。

## 在 GitHub Pages 发布

1. 用具有组织仓库创建和 Pages 设置权限的账号[创建仓库](https://github.com/new?owner=GXNU-ZhongLab&name=bineng-zhong)。核对 Owner 为 `GXNU-ZhongLab`，建议仓库名为 `bineng-zhong`。发布前确认照片、联系方式、CV 和待刊论文可以公开。
2. 将解压后的文件和整个 `assets` 文件夹上传到 `main` 分支的根目录并提交。保留文件夹结构，确保 `index.html` 在仓库最外层。不要只上传 ZIP。
3. 在仓库的 **Settings → Pages → Build and deployment** 下选择 **Deploy from a branch**，选择 **main** 和 **/ (root)**，点击 **Save**。如果组织禁用了 Pages，需要组织管理员先开放该功能。
4. 发布成功后，从 **Settings → Pages** 打开实际站点，在未登录的浏览器中测试主页和 CV。没有自定义域名时，按以上命名，预计地址为下列两项。

- 主页 `https://gxnu-zhonglab.github.io/bineng-zhong/`
- 英文简历 `https://gxnu-zhonglab.github.io/bineng-zhong/Bineng_Zhong_CV.pdf`

## 日常维护

- 发布使用的 `index.html` 已与 `Bineng_Zhong_Offline.html` 对齐，是自包含单文件：样式、字体、照片、6 篇精选论文配图、CV 下载和脚本均内嵌在文件内，无需 `style.css`、`site.js` 或 `assets` 即可完整显示。
- 在 `index.html` 中更新简介、精选论文（配图可点击放大）、研究、履历和学术服务；完整论文目录在首页底部的 `#bibliography` 区域（顶部 `Publications` 导航直达）。新增或修改论文时按年份复制相邻的 article 条目；新增年份时同步添加年份选项和对应的 section。检索结果数量自动统计。新增论文的作者顺序请按正式出版页面填写。
- `publications.html` 现在自动跳转到 `index.html#bibliography`。
- 更新简历时修改 `index.html` 内嵌的 `#downloadCV` 数据，同时保留 `Bineng_Zhong_CV.pdf` 这一文件名，已分享的链接将保持有效。
- `assets` 内保留原始照片、主题示意图、字体与字体许可，供直接链接和旧版兼容使用。
