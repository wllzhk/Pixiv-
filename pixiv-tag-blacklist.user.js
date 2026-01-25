// ==UserScript==
// @name         Pixiv 标签黑名单
// @namespace    http://tampermonkey.net/
// @version      2026-01-25
// @description  根据黑名单隐藏 Pixiv 上的作品
// @author       Zack
// @match        https://www.pixiv.net/novel/ranking*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=tampermonkey.net
// ==/UserScript==

(function() {
    'use strict';

    // 你的黑名单 TAG
    const BLACKLIST_TAGS = ["崩坏星穹铁道", "碧蓝航线", "明日方舟", "原神", "鸣潮"];

    // 过滤逻辑
    function filterNovels() {
        // 选择所有排行榜条目 (根据 HTML 结构，它们是带有 scroll-mt-24 的 li 元素)
        const items = document.querySelectorAll('li.scroll-mt-24');

        items.forEach(item => {
            // 找到包含 TAG 的列表
            const tagElements = item.querySelectorAll('ul span a');

            let isBlacklisted = false;

            tagElements.forEach(tagEl => {
                const tagText = tagEl.textContent.trim();

                // 检查该条目的 TAG 是否包含黑名单中的关键词
                if (BLACKLIST_TAGS.some(blackTag => tagText.includes(blackTag))) {
                    isBlacklisted = true;
                }
            });

            // 如果匹配到黑名单，隐藏该条目
            if (isBlacklisted) {
                // 使用 style.display 隐藏，这样不会破坏 ID 序列，但能从视觉上移除
                item.style.display = 'none';
                // 打印日志方便调试（可选）
                // console.log(`已隐藏黑名单作品: ${item.querySelector('div[title]').getAttribute('title')}`);
            }
        });
    }

    // 1. 页面加载时执行
    filterNovels();

    // 2. 使用 MutationObserver 监听动态加载（Pixiv 滚动加载时会自动触发）
    const observer = new MutationObserver((mutations) => {
        for (let mutation of mutations) {
            if (mutation.addedNodes.length > 0) {
                filterNovels();
                break;
            }
        }
    });

    // 监听整个文档主体，捕获列表更新
    observer.observe(document.body, {
        childList: true,
        subtree: true
    });

})();
