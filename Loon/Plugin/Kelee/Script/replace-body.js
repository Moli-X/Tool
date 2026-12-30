<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, minimum-scale=1.0, maximum-scale=1.0, user-scalable=no, shrink-to-fit=no, viewport-fit=cover">
    <title>插件中心</title>
    
    <meta name="theme-color" content="#f5f5f7" media="(prefers-color-scheme: light)">
    <meta name="theme-color" content="#000000" media="(prefers-color-scheme: dark)">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-status-bar-style" content="default">
    <meta name="apple-mobile-web-app-title" content="插件中心">
    <meta name="mobile-web-app-capable" content="yes">
    <meta name="application-name" content="插件中心">
    
    <link rel="manifest" href="./manifest.json">
    
    <!-- Favicon图标 - 多尺寸支持 -->
    <link rel="icon" type="image/x-icon" href="/IMG/Web/favicon_32px.ico">
    <link rel="shortcut icon" type="image/x-icon" href="/IMG/Web/favicon_32px.ico">
    
    <!-- 多尺寸图标支持 -->
    <link rel="icon" type="image/x-icon" sizes="16x16" href="/IMG/Web/favicon_16px.ico">
    <link rel="icon" type="image/x-icon" sizes="32x32" href="/IMG/Web/favicon_32px.ico">
    <link rel="icon" type="image/x-icon" sizes="48x48" href="/IMG/Web/favicon_48px.ico">
    <link rel="icon" type="image/x-icon" sizes="64x64" href="/IMG/Web/favicon_64px.ico">
    <link rel="icon" type="image/x-icon" sizes="128x128" href="/IMG/Web/favicon_128px.ico">
    <link rel="icon" type="image/x-icon" sizes="256x256" href="/IMG/Web/favicon_256px.ico">
    
    <!-- Apple设备图标 -->
    <link rel="apple-touch-icon" href="/IMG/Web/favicon_128px.ico">
  
    <style>
        /* ==========================================================================
           Web 字体核心配置 - PingFang SC Web字体完整定义
           确保Firefox 146、Chrome 143、Safari跨浏览器兼容
           ========================================================================== */
        
        /* 1. 超细体 (Ultralight) - font-weight: 100 */
        @font-face {
            font-family: 'PingFang SC';
            src: url('./Font/PingFangSC-Ultralight.woff2') format('woff2');
            font-weight: 100;
            font-style: normal;
            font-display: swap;
            unicode-range: U+4E00-9FFF, U+3400-4DBF, U+20000-2A6DF, U+2A700-2B73F, U+2B740-2B81F, U+2B820-2CEAF, U+F900-FAFF, U+2F800-2FA1F;
        }

        /* 2. 细体 (Thin) - font-weight: 200 */
        @font-face {
            font-family: 'PingFang SC';
            src: url('./Font/PingFangSC-Thin.woff2') format('woff2');
            font-weight: 200;
            font-style: normal;
            font-display: swap;
            unicode-range: U+4E00-9FFF, U+3400-4DBF, U+20000-2A6DF, U+2A700-2B73F, U+2B740-2B81F, U+2B820-2CEAF, U+F900-FAFF, U+2F800-2FA1F;
        }

        /* 3. 轻体 (Light) - font-weight: 300 */
        @font-face {
            font-family: 'PingFang SC';
            src: url('./Font/PingFangSC-Light.woff2') format('woff2');
            font-weight: 300;
            font-style: normal;
            font-display: swap;
            unicode-range: U+4E00-9FFF, U+3400-4DBF, U+20000-2A6DF, U+2A700-2B73F, U+2B740-2B81F, U+2B820-2CEAF, U+F900-FAFF, U+2F800-2FA1F;
        }

        /* 4. 常规体 (Regular) - font-weight: 400 */
        @font-face {
            font-family: 'PingFang SC';
            src: url('./Font/PingFangSC-Regular.woff2') format('woff2');
            font-weight: 400;
            font-style: normal;
            font-display: swap;
            unicode-range: U+4E00-9FFF, U+3400-4DBF, U+20000-2A6DF, U+2A700-2B73F, U+2B740-2B81F, U+2B820-2CEAF, U+F900-FAFF, U+2F800-2FA1F;
        }

        /* 5. 中等体 (Medium) - font-weight: 500 */
        @font-face {
            font-family: 'PingFang SC';
            src: url('./Font/PingFangSC-Medium.woff2') format('woff2');
            font-weight: 500;
            font-style: normal;
            font-display: swap;
            unicode-range: U+4E00-9FFF, U+3400-4DBF, U+20000-2A6DF, U+2A700-2B73F, U+2B740-2B81F, U+2B820-2CEAF, U+F900-FAFF, U+2F800-2FA1F;
        }

        /* 6. 半粗体 (Semibold) - font-weight: 600 */
        @font-face {
            font-family: 'PingFang SC';
            src: url('./Font/PingFangSC-Semibold.woff2') format('woff2');
            font-weight: 600;
            font-style: normal;
            font-display: swap;
            unicode-range: U+4E00-9FFF, U+3400-4DBF, U+20000-2A6DF, U+2A700-2B73F, U+2B740-2B81F, U+2B820-2CEAF, U+F900-FAFF, U+2F800-2FA1F;
        }

        /* ==========================================================================
           全局样式重置与字体应用
           ========================================================================== */

        :root {
            /* 颜色系统 - 浅色模式 */
            --bg-color: #f5f5f7;
            --text-color: #1d1d1f;
            --text-secondary: #6e6e73;
            --text-tertiary: #8e8e93;
            --card-bg: #fff;
            --border-color: #e5e5ea;
            --accent-color: #007aff;
            --accent-hover: #0062cc;
            
            /* 背景色系统 */
            --announcement-bg: #FFF9DE;
            --loading-bg: #f0f0f0;
            --loading-bg-alt: #e0e0e0;
            --filter-bg: #f2f2f7;
            --filter-hover: #e5e5ea;
            --icon-bg: #f5f5f5;
            
            /* 阴影系统 */
            --shadow-light: rgba(0, 0, 0, 0.05);
            --shadow-medium: rgba(0, 0, 0, 0.1);
            --shadow-heavy: rgba(0, 0, 0, 0.2);
            --shadow-card: 0 2px 8px var(--shadow-light);
            --shadow-hover: 0 4px 16px var(--shadow-medium);
            
            /* 尺寸系统 */
            --border-radius-sm: 8px;
            --border-radius-md: 10px;
            --border-radius-lg: 12px;
            --border-radius-xl: 14px;
            --border-radius-round: 50%;
            --spacing-xs: 4px;
            --spacing-sm: 8px;
            --spacing-md: 12px;
            --spacing-lg: 16px;
            --spacing-xl: 24px;
            
            /* 动画系统 */
            --transition-fast: 0.2s ease;
            --transition-normal: 0.3s ease;
            --transition-slow: 0.5s ease;
        }

        /* 深色模式变量 */
        @media (prefers-color-scheme: dark) {
            :root {
                --bg-color: #000000;
                --text-color: #ffffff;
                --text-secondary: #98989d;
                --text-tertiary: #636366;
                --card-bg: #1c1c1e;
                --border-color: #38383a;
                --shadow-light: rgba(0, 0, 0, 0.3);
                --shadow-medium: rgba(0, 0, 0, 0.4);
                --shadow-heavy: rgba(0, 0, 0, 0.6);
                --announcement-bg: #2c2c2e;
                --loading-bg: #2c2c2e;
                --loading-bg-alt: #3a3a3c;
                --filter-bg: #2c2c2e;
                --filter-hover: #3a3a3c;
                --accent-color: #0a84ff;
                --accent-hover: #409cff;
                --icon-bg: #2c2c2e;
            }
        }

        /* 强制所有元素（包括表单控件）继承字体设置 */
        *, *::before, *::after {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: inherit;
            -webkit-font-smoothing: inherit;
            text-rendering: inherit;
        }
        
        html {
            /* 默认非Apple设备使用Web字体 */
            font-family: "PingFang SC", sans-serif;
            
            /* 中西文混排优化方案 - 移除traditional设置避免繁体显示 */
            letter-spacing: 0.05em; /* 微调所有字符间距，黄金值0.05em */
            font-variant-east-asian: normal; /* 确保简体中文正确显示 */
            text-rendering: optimizeLegibility; /* 提升字体渲染质量，对PingFang SC有效 */
            
            /* 开启抗锯齿 - 确保跨浏览器兼容 */
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
            
            font-weight: 400;
            background-color: var(--bg-color);
            
            /* 移动端优化 */
            -webkit-tap-highlight-color: transparent;
            -webkit-text-size-adjust: 100%;
            -ms-text-size-adjust: 100%;
            touch-action: pan-y;
        }

        /* Apple设备专用样式 - 使用系统字体 */
        @supports (-webkit-backdrop-filter: none) or (backdrop-filter: none) {
            /* 检测Apple设备：iOS Safari、macOS Safari等 */
            html {
                /* Apple设备系统字体栈 - 优先使用原生PingFang SC */
                font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Helvetica Neue", sans-serif;
                
                /* Apple设备字体渲染优化 */
                -webkit-font-smoothing: subpixel-antialiased; /* macOS最佳渲染 */
                text-rendering: optimizeLegibility;
            }
            
            /* Apple移动设备进一步优化 */
            @media (max-width: 768px) {
                html {
                    /* iOS设备字体渲染 */
                    -webkit-font-smoothing: antialiased;
                    font-weight: 400; /* iOS字体权重微调 */
                }
            }
        }
        
        /* 文本选择和触摸控制 */
        input, textarea, [contenteditable] {
            user-select: text !important;
            -webkit-user-select: text !important;
            touch-action: manipulation !important;
        }
        
        .banner-container, .banner-wrapper {
            touch-action: pan-x pan-y !important;
        }

        body {
            color: var(--text-color);
            line-height: 1.5;
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            position: relative;
            overflow-x: hidden;
            overscroll-behavior-y: none; /* 禁用浏览器默认的下拉回弹，交给JS处理 */
            user-select: none;
            -webkit-user-select: none;
        }
        
        /* 避免影响代码、按钮、输入框等特殊元素的letter-spacing */
        code, pre, .btn, input, textarea, select, button {
            letter-spacing: normal !important;
            font-family: "PingFang SC", "PingFang SC Regular", "Noto Sans SC", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif !important;
        }
        
        /* 防止iOS设备橡皮筋效果显示不同颜色 */
        body::before, body::after {
            content: '';
            position: fixed;
            left: 0;
            width: 100%;
            height: 100vh;
            z-index: -1;
        }
        
        body::before {
            top: -100vh;
            background-color: var(--bg-color);
        }
        
        body::after {
            bottom: -100vh;
            background-color: var(--card-bg);
        }

        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 20px;
            width: 100%;
            box-sizing: border-box;
            background-color: var(--bg-color); /* 确保背景色 */
            will-change: transform; /* 优化动画性能 */
            position: relative;
            z-index: 1;
        }

        /* 通用卡片样式 */
        .card-base {
            background-color: var(--card-bg);
            border-radius: var(--border-radius-lg);
            box-shadow: var(--shadow-card);
            transition: var(--transition-normal);
        }
        
        .card-base:hover {
            box-shadow: var(--shadow-hover);
        }
        
        /* 轮播图样式 */
        .banner-container {
            width: 100%;
            overflow: hidden;
            position: relative;
            border-radius: var(--border-radius-lg);
            margin: var(--spacing-lg) 0;
            box-shadow: 0 4px 12px var(--shadow-medium);
            min-height: 120px;
        }

        .banner-wrapper {
            display: flex;
            transition: transform 0.5s ease;
            min-height: 120px;
            width: 100%;
        }

        .banner-slide {
            min-width: 100%;
            width: 100%;
            position: relative;
            flex-shrink: 0;
            flex-grow: 0;
        }

        .banner-slide img {
            width: 100%;
            height: auto;
            display: block;
            transition: opacity var(--transition-fast);
        }
        
        .banner-slide img[src*="data:image/svg+xml"] {
            opacity: 0.8;
            filter: grayscale(20%);
        }
        
        /* 加载占位符样式 */
        .loading-placeholder {
            background-color: var(--loading-bg);
            display: flex;
            align-items: center;
            justify-content: center;
            animation: pulse 1.5s infinite alternate;
        }
        
        @keyframes pulse {
            0% { background-color: var(--loading-bg); }
            100% { background-color: var(--loading-bg-alt); }
        }

        .banner-dots {
            position: absolute;
            bottom: 15px;
            left: 50%;
            transform: translateX(-50%);
            display: flex;
            gap: 8px;
        }

        .banner-dot {
            width: 8px;
            height: 8px;
            border-radius: var(--border-radius-round);
            background-color: rgba(255, 255, 255, 0.5);
            cursor: pointer;
            transition: background-color var(--transition-fast);
        }

        .banner-dot.active {
            background-color: #fff;
        }

        /* 通用按钮样式 */
        .btn-base {
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            border: none;
            border-radius: var(--border-radius-md);
            transition: var(--transition-fast);
            font-family: inherit;
            outline: none;
        }
        
        .btn-round {
            border-radius: var(--border-radius-round);
        }
        
        .btn-icon {
            width: 40px;
            height: 40px;
            font-size: 20px;
        }
        
        .banner-prev, .banner-next {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            width: 40px;
            height: 40px;
            background-color: rgba(255, 255, 255, 0.5);
            border-radius: var(--border-radius-round);
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            font-size: 20px;
            color: #333;
            transition: var(--transition-fast);
        }
        .banner-prev {
            left: 15px;
        }

        .banner-next {
            right: 15px;
        }

        .banner-prev:hover, .banner-next:hover {
            background-color: rgba(255, 255, 255, 0.8);
        }

        /* 移动设备上隐藏轮播图切换按钮 */
        @media (max-width: 768px) {
            .banner-prev, .banner-next {
                display: none;
            }
        }

        /* 平板设备轮播图优化 */
        @media (min-width: 481px) and (max-width: 1024px) {
            .banner-container {
                overflow: hidden;
                position: relative;
            }
            
            .banner-wrapper {
                display: flex;
                width: 100%;
                transition: transform 0.5s ease;
            }
            
            .banner-slide {
                min-width: 100%;
                width: 100%;
                flex-shrink: 0;
                flex-grow: 0;
                position: relative;
            }
            
            .banner-slide img {
                width: 100%;
                height: auto;
                display: block;
            }
        }

        /* 公告横幅样式 */
        .announcement {
            background-color: var(--announcement-bg);
            padding: var(--spacing-md) var(--spacing-lg);
            border-radius: var(--border-radius-md);
            margin: var(--spacing-lg) 0;
            display: flex;
            align-items: center;
            box-shadow: var(--shadow-card);
            width: 100%;
            box-sizing: border-box;
            max-width: 100%;
        }

        .announcement-icon {
            margin-right: var(--spacing-md);
            font-size: 20px;
            flex-shrink: 0;
        }

        .announcement-text {
            font-size: 14px;
            color: var(--text-color);
            flex-grow: 1;
            transition: opacity var(--transition-fast);
            overflow: hidden;
            white-space: nowrap;
            position: relative;
            min-height: 20px;
            font-weight: 400;
        }
        
        .announcement-text-content {
            display: inline-block;
            transition: transform linear;
            will-change: transform; /* 优化动画性能 */
            backface-visibility: hidden; /* 防止闪烁 */
        }
        
        /* PWA模式下的特殊优化 */
        @media (display-mode: standalone) {
            .announcement-text {
                font-size: 14px;
                line-height: 1.4;
            }
            
            .announcement-text-content {
                transform: translateZ(0); /* 启用硬件加速 */
            }
        }

        /* 搜索和筛选区域 */
        .search-filter-container {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin: var(--spacing-lg) 0;
            flex-wrap: wrap;
            gap: var(--spacing-sm);
            width: 100%;
            box-sizing: border-box;
            max-width: 100%;
        }

        .search-box {
            position: relative;
            flex-grow: 1;
            max-width: 100%;
            width: 100%;
            box-sizing: border-box;
        }

        .search-input {
            width: 100%;
            padding: var(--spacing-sm) var(--spacing-lg) var(--spacing-sm) 38px;
            padding-right: 48px;
            border: 2px solid transparent;
            border-radius: 10px !important; /* 确保搜索框保持圆角 */
            background-color: var(--card-bg);
            color: var(--text-color);
            font-size: 16px;
            line-height: 1.4 !important;
            box-shadow: var(--shadow-card);
            transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
            -webkit-appearance: none;
            appearance: none;
            height: 48px;
            box-sizing: border-box;
            caret-color: var(--text-color) !important;
            -webkit-user-select: text;
            user-select: text;
            -webkit-tap-highlight-color: transparent;
            font-weight: 400;
            vertical-align: baseline !important;
            text-align: left !important;
            transform: none !important;
            will-change: auto !important;
        }

        .search-input:focus {
            outline: none;
            border: 2px solid rgba(0, 122, 255, 0.6);
            box-shadow: 0 2px 8px var(--shadow-light);
        }

        .search-icon {
            position: absolute;
            left: 15px;
            top: 50%;
            transform: translateY(-50%);
            color: var(--text-tertiary);
            z-index: 2;
            pointer-events: none;
            font-size: 16px;
            display: block;
        }

        .filter-button {
            position: absolute;
            right: 10px;
            top: 50%;
            transform: translateY(-50%);
            width: 36px;
            height: 36px;
            background-color: var(--card-bg);
            border: none;
            border-radius: var(--border-radius-round);
            font-size: 16px;
            color: var(--accent-color);
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: background-color var(--transition-fast);
            z-index: 2;
            -webkit-appearance: none;
            appearance: none;
        }

        .filter-button:hover {
            background-color: var(--filter-bg);
        }

        /* 筛选弹窗 */
        .filter-modal {
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.5);
            z-index: 1000;
            justify-content: center;
            align-items: center;
            pointer-events: auto;
            opacity: 1;
        }

        .filter-modal-content {
            background-color: var(--card-bg) !important;
            color: var(--text-color) !important;
            border-radius: var(--border-radius-xl);
            padding: 20px;
            width: 90%;
            max-width: 500px;
            max-height: 80vh;
            overflow-y: auto;
            box-shadow: 0 10px 25px var(--shadow-heavy);
            position: relative;
            z-index: 1001;
            pointer-events: auto;
        }

        .filter-modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
            padding-bottom: 10px;
            border-bottom: 1px solid var(--border-color);
        }

        .filter-modal-title {
            font-size: 18px;
            font-weight: 600; /* 自动匹配 Semibold 字体 */
            color: var(--text-color) !important;
        }

        .filter-modal-close {
            background: none;
            border: none;
            font-size: 24px;
            color: var(--text-tertiary) !important;
            cursor: pointer;
        }

        /* 特别声明弹窗 */
        .disclaimer-overlay {
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.5);
            z-index: 2000;
            justify-content: center;
            align-items: center;
            backdrop-filter: blur(4px);
            -webkit-backdrop-filter: blur(4px);
        }

        .disclaimer-overlay.active {
            display: flex;
        }

        .disclaimer-card {
            background-color: var(--card-bg) !important;
            color: var(--text-color) !important;
            border-radius: var(--border-radius-xl);
            padding: 28px 24px 24px;
            width: 90%;
            max-width: 400px;
            box-shadow: 0 10px 25px var(--shadow-heavy);
            text-align: center;
            animation: disclaimer-fade-in 0.3s ease;
        }

        @keyframes disclaimer-fade-in {
            from { opacity: 0; transform: scale(0.92); }
            to { opacity: 1; transform: scale(1); }
        }

        .disclaimer-icon {
            font-size: 40px;
            margin-bottom: 12px;
        }

        .disclaimer-title {
            font-size: 18px;
            font-weight: 600;
            color: var(--text-color) !important;
            margin-bottom: 14px;
        }

        .disclaimer-body {
            font-size: 14px;
            font-weight: 400;
            color: var(--text-secondary) !important;
            line-height: 1.7;
            margin-bottom: 24px;
            padding: 0 4px;
        }

        .disclaimer-btn {
            display: block;
            width: 100%;
            padding: 12px 0;
            border: none;
            border-radius: 10px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            background-color: var(--accent-color);
            color: #fff;
            transition: background-color 0.2s ease;
        }

        .disclaimer-btn:hover {
            background-color: var(--accent-hover);
        }

        .disclaimer-btn:active {
            transform: scale(0.98);
        }

        .filter-options {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            padding: 10px 0;
        }

        .filter-option {
            display: inline-block;
            padding: 8px 16px;
            border-radius: 20px;
            background-color: var(--filter-bg) !important;
            color: var(--text-color) !important;
            font-size: 14px;
            cursor: pointer;
            border: 1px solid var(--border-color) !important;
            font-weight: 400;
        }

        .filter-option:hover {
            background-color: var(--filter-hover) !important;
        }

        .filter-option.active {
            background-color: var(--accent-color) !important;
            color: #ffffff !important;
            border-color: var(--accent-color) !important;
        }

        .filter-option.active:hover {
            background-color: var(--accent-hover) !important;
        }

        .filter-actions {
            display: flex;
            justify-content: flex-end;
            margin-top: 20px;
            gap: 10px;
        }

        .filter-cancel, .filter-apply {
            padding: 10px 20px;
            border-radius: 10px;
            font-size: 16px;
            cursor: pointer;
            border: none;
            font-weight: 600;
        }

        .filter-cancel {
            background-color: var(--filter-bg);
            color: var(--text-color);
        }

        .filter-cancel:hover {
            background-color: var(--filter-hover);
        }

        .filter-apply {
            background-color: var(--accent-color);
            color: #fff;
        }

        .filter-apply:hover {
            background-color: var(--accent-hover);
        }

        /* 插件卡片样式 */
        .plugins-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
            gap: 20px;
            margin-top: 20px;
            margin-bottom: 20px;
        }

        .plugin-card {
            background-color: var(--card-bg);
            border-radius: var(--border-radius-lg);
            padding: 20px;
            display: flex;
            flex-direction: column;
            box-shadow: 0 2px 8px var(--shadow-light);
            transition: box-shadow var(--transition-fast), border var(--transition-fast);
            position: relative;
            border: 2px solid transparent;
        }

        .plugin-card:hover {
            border-color: rgba(0, 122, 255, 0.1);
            box-shadow: 0 4px 12px var(--shadow-medium);
        }

        .plugin-header {
            display: flex;
            margin-bottom: 15px;
        }

        .plugin-icon {
            width: 60px;
            height: 60px;
            border-radius: var(--border-radius-xl);
            overflow: hidden;
            margin-right: 20px;
            flex-shrink: 0;
            background-color: var(--icon-bg);
            position: relative;
        }

        .plugin-icon::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: var(--icon-bg);
            z-index: 0;
            opacity: 1;
            transition: opacity 0.3s ease;
        }

        .plugin-icon img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: opacity var(--transition-fast);
            opacity: 0;
            position: relative;
            z-index: 1;
        }
        
        .plugin-icon img.loaded {
            opacity: 1;
        }
        
        .plugin-icon img.loaded + ::before,
        .plugin-icon:has(img.loaded)::before {
            opacity: 0;
        }
        
        .lazy-icon {
            background-color: var(--loading-bg);
            border-radius: var(--border-radius-xl);
        }

        .plugin-info {
            flex-grow: 1;
            display: flex;
            flex-direction: column;
            position: relative;
        }

        .plugin-name {
            font-size: 18px;
            font-weight: 600; /* 自动匹配 Semibold 字体 */
            margin-bottom: 4px;
            color: var(--text-color);
            line-height: 1.2;
            margin-top: 0;
            word-wrap: break-word;
            word-break: break-word;
            overflow-wrap: break-word;
        }

        .plugin-description {
            font-size: 14px;
            color: var(--text-secondary);
            overflow: hidden;
            white-space: pre-line;
            line-height: 1.5;
            max-height: 63px;
            font-weight: 400;
        }

        .plugin-footer {
            position: relative;
            margin-top: 15px;
            min-height: 40px;
        }

        .plugin-date {
            font-size: 12px;
            color: var(--text-tertiary);
            line-height: 1.4;
            font-weight: 400;
        }

        .plugin-authors {
            position: absolute;
            bottom: 20px;
            left: 20px;
            display: flex;
            align-items: center;
            gap: 10px;
            height: 32px;
        }

        .author-avatar {
            width: 32px;
            height: 32px;
            border-radius: 50%;
            overflow: hidden;
            background-color: var(--loading-bg);
            color: transparent;
            object-fit: cover;
            display: block;
            box-shadow: 0 0 0 1px var(--border-color);
            cursor: default; /* Changed from pointer */
            transition: transform 0.2s ease;
        }
        
        .author-avatar.interactive {
            cursor: pointer;
        }

        .author-avatar:hover {
            transform: scale(1.1);
            z-index: 10;
        }

        .plugin-install {
            position: absolute;
            bottom: 20px;
            right: 20px;
            padding: 8px 16px;
            background-color: var(--accent-color);
            color: #fff;
            border: none;
            border-radius: 20px;
            font-size: 14px;
            font-weight: 600; /* 自动匹配 Semibold 字体 */
            cursor: pointer;
            transition: background-color 0.3s ease;
            text-decoration: none;
        }

        .plugin-install:hover {
            background-color: var(--accent-hover);
        }

        .no-results {
            text-align: center;
            padding: 40px 0;
            font-size: 18px;
            color: var(--text-tertiary);
            grid-column: 1 / -1;
        }

        /* 作者信息弹出卡片 */
        .author-popover {
            position: fixed;
            background-color: var(--card-bg);
            border-radius: 12px;
            box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
            border: 1px solid var(--border-color);
            padding: 16px;
            width: 280px;
            z-index: 2000;
            opacity: 0;
            visibility: hidden;
            transform: translateY(10px);
            transition: opacity 0.2s ease, transform 0.2s ease, visibility 0.2s;
            pointer-events: none;
        }

        .author-popover.active {
            opacity: 1;
            visibility: visible;
            transform: translateY(0);
            pointer-events: auto;
        }

        .popover-header {
            display: flex;
            align-items: center;
            margin-bottom: 12px;
        }

        .popover-avatar {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            overflow: hidden;
            margin-right: 12px;
            flex-shrink: 0;
            background-color: var(--loading-bg);
            box-shadow: 0 0 0 1px var(--border-color);
        }

        .popover-avatar img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            color: transparent; /* 隐藏alt文字 */
        }

        .popover-info {
            display: flex;
            flex-direction: column;
            overflow: hidden;
        }

        .popover-name {
            font-size: 16px;
            font-weight: 600; /* 自动匹配 Semibold 字体 */
            color: var(--text-color);
            margin-bottom: 2px;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .popover-link {
            font-size: 13px;
            color: var(--text-secondary);
            text-decoration: none;
            display: inline-flex;
            align-items: center;
            transition: color 0.2s ease;
            font-weight: 400;
        }

        .popover-link:hover {
            color: var(--accent-color);
            text-decoration: underline;
        }

        .popover-link svg {
            width: 12px;
            height: 12px;
            margin-right: 4px;
            fill: currentColor;
        }

        /* 移动端遮罩层 */
        .popover-overlay {
            position: fixed;
            /* 修改：向四周延伸，确保覆盖 iOS 顶部和底部的安全区域 */
            top: -100px;
            left: 0;
            right: 0;
            bottom: -100px;
            
            background-color: rgba(0, 0, 0, 0.4);
            z-index: 1999;
            opacity: 0;
            visibility: hidden;
            transition: opacity 0.3s ease;
            
            /* 优化：增加模糊度并添加 iOS 兼容前缀 */
            backdrop-filter: blur(4px);
            -webkit-backdrop-filter: blur(4px);
            
            /* 防止遮罩层上的触摸操作穿透 */
            touch-action: none;
        }

        .popover-overlay.active {
            opacity: 1;
            visibility: visible;
        }

        /* 下拉刷新指示器 */
        .refresh-indicator {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 60px;
            display: flex;
            justify-content: center;
            align-items: flex-end;
            padding-bottom: 15px;
            z-index: 999;
            pointer-events: none;
            opacity: 0;
            transform: translateY(-60px);
            transition: opacity 0.3s ease, transform 0.3s ease;
        }
        
        .refresh-spinner {
            width: 24px;
            height: 24px;
            border: 2.5px solid var(--text-tertiary);
            border-top-color: var(--accent-color);
            border-radius: 50%;
        }
        
        .refresh-indicator.refreshing .refresh-spinner {
            animation: refresh-spin 0.8s linear infinite;
            border-color: var(--border-color);
            border-top-color: var(--accent-color);
        }
        
        @keyframes refresh-spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }

        /* 响应式设计 */
        @media (max-width: 768px) {
            .plugins-grid {
                grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
                margin-bottom: 20px;
            }

            .search-filter-container {
                flex-direction: column;
                align-items: stretch;
                width: 100%;
                padding: 0;
            }

            .search-box {
                max-width: none;
                width: 100%;
            }

            .filter-button {
                position: absolute;
                right: 10px;
                top: 50%;
                transform: translateY(-50%);
                width: 36px;
                height: 36px;
                justify-content: center;
            }
            
            .container {
                padding: 0 10px;
                width: 100%;
            }
            
            .banner-container,
            .announcement {
                width: 100%;
                margin-left: 0;
                margin-right: 0;
                border-radius: 10px;
            }

            /* 移动端Popver居中显示 */
            .author-popover {
                position: fixed;
                top: 50% !important;
                left: 50% !important;
                transform: translate(-50%, -40%) scale(0.95);
                width: 85%;
                max-width: 320px;
            }

            .author-popover.active {
                transform: translate(-50%, -50%) scale(1);
            }
        }


        
        /* 页面底部版权信息样式 */
        .footer {
            background-color: var(--card-bg); /* 设置为 #FFFFFF 或 #1C1C1E */
            padding: 20px 0 calc(20px + env(safe-area-inset-bottom));
            margin-top: auto;
            border-top: 1px solid var(--border-color);
        }
        
        .footer .container {
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            background-color: transparent; /* 修复：移除容器的灰色背景，使其透明 */
        }
        
        .copyright {
            font-size: 14px;
            color: var(--text-secondary);
            margin-bottom: 10px;
            font-weight: 400;
        }
        
        .links {
            display: flex;
            gap: 20px;
        }
        
        .footer-link {
            color: var(--accent-color);
            text-decoration: none;
            font-size: 14px;
            transition: color 0.3s ease;
            font-weight: 400;
        }
        
        .footer-link:hover {
            color: var(--accent-hover);
            text-decoration: underline;
        }
        
        /* 响应式设计 - 移动端优化（合并所有480px媒体查询） */
        @media (max-width: 480px) {
            /* 容器和布局 */
            .container { padding: 0 8px; width: 100%; }
            
            /* 筛选模态框 */
            .filter-modal-content { width: 95%; padding: 15px; }
            .filter-modal-title { font-size: 16px; }
            .filter-options { gap: 8px; }
            .filter-option { padding: 6px 12px; font-size: 14px; }

            /* 特别声明弹窗 */
            .disclaimer-card { padding: 24px 18px 20px; }
            .disclaimer-icon { font-size: 36px; }
            .disclaimer-title { font-size: 16px; }
            .disclaimer-body { font-size: 13px; }
            
            /* 插件网格和搜索 */
            .plugins-grid { grid-template-columns: 1fr; width: 100%; margin: 20px 0; }
            .search-input {
                font-size: 14px;
                line-height: 1.4;
                padding: 10px 15px 10px 35px;
                padding-right: 45px;
                width: 100%;
                text-align: left;
                vertical-align: top;
            }
            .search-icon { left: 12px; font-size: 14px; z-index: 2; pointer-events: none; display: block; }
            .filter-button { width: 32px; height: 32px; font-size: 14px; }
            
            /* 轮播图和公告 */
            .banner-container,
            .announcement,
            .search-filter-container {
                width: 100%;
                margin-left: 0;
                margin-right: 0;
                border-radius: 8px;
            }
            .banner-container { margin: 20px 0; overflow: hidden; }
            .banner-wrapper { min-height: 100px; }
            .banner-slide img { min-height: 100px; }
            .banner-slide { min-width: 100%; width: 100%; }
            .announcement { padding: 10px 15px; margin: 20px 0; }
            
            /* 页脚 */
            .footer .container { padding: 0 15px; }
            .copyright, .footer-link { font-size: 12px; }
        }
        

        


        
        .footer,
        .banner-container,
        .announcement {
            opacity: 1;
            transform: translateY(0);
            max-height: 1000px; /* 足够大的值以容纳内容 */
            transition: opacity 0.3s ease, transform 0.3s ease, max-height 0.3s ease;
        }
        
        /* 修复iOS上输入框聚焦时的问题 */
        input, textarea, select {
            font-size: 16px; /* 防止iOS缩放 */
            -webkit-appearance: none; /* 移除iOS默认样式 */
            appearance: none;
            /* 修复光标定位问题 */
            line-height: normal;
            text-align: left;
            vertical-align: baseline;
            /* 避免transform导致的定位问题 */
            transform: none;
            will-change: auto;
        }
    </style>
</head>
<body>
    <!-- 特别声明弹窗 -->
    <div class="disclaimer-overlay" id="disclaimerOverlay">
        <div class="disclaimer-card">
            <div class="disclaimer-icon">⚠️</div>
            <div class="disclaimer-title">特别声明</div>
            <div class="disclaimer-body">
                禁止爬取本站内容、二次修改及公开分发
            </div>
            <button class="disclaimer-btn" id="disclaimerAgree">同意</button>
        </div>
    </div>

    <div id="refreshIndicator" class="refresh-indicator">
        <div class="refresh-spinner"></div>
    </div>
    
    <div class="container">
        <div class="banner-container">
            <div class="banner-wrapper" id="bannerWrapper"></div>
            <div class="banner-dots" id="bannerDots"></div>
            <div class="banner-prev" id="bannerPrev">❮</div>
            <div class="banner-next" id="bannerNext">❯</div>
        </div>

        <div class="announcement">
            <div class="announcement-icon">📢</div>
            <div class="announcement-text" id="announcementText"></div>
        </div>

        <div class="search-filter-container">
            <div class="search-box">
                <input type="text" class="search-input" id="searchInput" placeholder="搜索插件..." autocomplete="off" inputmode="search">
                <div class="search-icon">🔍</div>
                <button class="filter-button" id="filterButton">🔽</button>
            </div>
        </div>

        <div class="plugins-grid" id="pluginsGrid"></div>
    </div>

    <div class="filter-modal" id="filterModal">
        <div class="filter-modal-content">
            <div class="filter-modal-header">
                <div class="filter-modal-title">选择类别</div>
                <button class="filter-modal-close" id="filterClose">×</button>
            </div>
            <div class="filter-options" id="filterOptions">
                </div>
            </div>
    </div>

    <div class="popover-overlay" id="popoverOverlay"></div>
    <div class="author-popover" id="authorPopover">
        <div class="popover-header">
            <div class="popover-avatar">
                <img id="popoverAvatarImg" src="" alt="Author Avatar">
            </div>
            <div class="popover-info">
                <div class="popover-name" id="popoverName"></div>
                <a href="#" class="popover-link" id="popoverLink" target="_blank">
                    <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 3 8.17 7.07 9.51.5.09.68-.22.68-.48 0-.24-.01-.88-.01-1.73-2.91.63-3.53-1.4-3.53-1.4-.45-1.15-1.11-1.46-1.11-1.46-.95-.65.07-.64.07-.64 1.05.08 1.6 1.08 1.6 1.08.94 1.61 2.46 1.14 3.06.88.09-.68.37-1.14.67-1.41-2.32-.26-4.77-1.16-4.77-5.16 0-1.14.41-2.07 1.08-2.81-.11-.26-.47-1.33.1-2.77 0 0 .87-.28 2.85 1.06a9.93 9.93 0 015.18 0c1.98-1.34 2.85-1.06 2.85-1.06.57 1.44.21 2.51.1 2.77.68.74 1.08 1.67 1.08 2.81 0 4.01-2.45 4.9-4.79 5.16.38.33.72.98.72 1.97 0 1.42-.01 2.57-.01 2.92 0 .26.18.57.69.48A10.01 10.01 0 0022 12c0-5.52-4.48-10-10-10z"/></svg>
                    访问主页
                </a>
            </div>
        </div>
    </div>

    <script>
        const CACHE_CONFIG = {
            CACHE_NAME: 'pwa-static-v6',
            DATA_FILE: 'list.json',
            IMAGE_LOAD_TIMEOUT: 1000
        };
        
        const CacheManager = {
            elements: new Map(),
            
            async getCached(url) {
                try {
                    const cache = await caches.open(CACHE_CONFIG.CACHE_NAME);
                    const cachedResponse = await cache.match(url);
                    if (cachedResponse) {
                        const blob = await cachedResponse.blob();
                        return URL.createObjectURL(blob);
                    }
                } catch (cacheError) {
                    console.warn('从缓存获取资源失败:', cacheError);
                }
                return null;
            },
            
            getDefaultIcon: () => 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 60 60\' width=\'60\' height=\'60\'%3E%3Crect width=\'60\' height=\'60\' fill=\'%23f0f0f0\' rx=\'14\'/%3E%3C/svg%3E',
            getDefaultBanner: () => 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 200" width="400" height="200"%3E%3Crect width="400" height="200" fill="%23f0f0f0"/%3E%3C/svg%3E'
        };
        

        
        class IconLazyLoader {
            constructor() {
                this.observer = null;
                this.loadingQueue = new Set();
                this.loadedIcons = new Set();
                this.initObserver();
            }
            
            initObserver() {
                if (!('IntersectionObserver' in window)) {
                    this.fallbackLoad = true;
                    return;
                }
                
                const options = {
                    root: null,
                    rootMargin: '50px',
                    threshold: 0.1
                };
                
                this.observer = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            this.loadIcon(entry.target);
                            this.observer.unobserve(entry.target);
                        }
                    });
                }, options);
            }
            
            observe(imgElement) {
                if (this.fallbackLoad) {
                    this.loadIcon(imgElement);
                    return;
                }
                
                if (this.observer && !this.loadedIcons.has(imgElement)) {
                    this.observer.observe(imgElement);
                }
            }
            
            loadIcon(imgElement) {
                const iconUrl = imgElement.dataset.src;
                if (!iconUrl || this.loadingQueue.has(imgElement) || this.loadedIcons.has(imgElement)) {
                    return;
                }
                
                this.loadingQueue.add(imgElement);
                
                const img = new Image();
                
                img.onload = () => {
                    imgElement.src = iconUrl;
                    imgElement.classList.add('loaded');
                    this.loadingQueue.delete(imgElement);
                    this.loadedIcons.add(imgElement);
                };
                
                img.onerror = async () => {
                    const cachedIcon = await CacheManager.getCached(iconUrl);
                    imgElement.src = cachedIcon || CacheManager.getDefaultIcon();
                    imgElement.classList.add('loaded');
                    this.loadingQueue.delete(imgElement);
                    this.loadedIcons.add(imgElement);
                };
                
                img.src = iconUrl;
            }
            
            disconnect() {
                if (this.observer) {
                    this.observer.disconnect();
                }
                this.loadingQueue.clear();
            }
        }
        
        const iconLazyLoader = new IconLazyLoader();

        const AuthorManager = {
            avatarCache: new Map(),

            getAvatar(author) {
                if (!author || !author.name) return null;
                
                // 检查缓存
                const cacheKey = author.name;
                if (this.avatarCache.has(cacheKey)) {
                    return this.avatarCache.get(cacheKey);
                }

                let avatarUrl = '';
                
                // 尝试从 GitHub 主页解析头像
                if (author.homepage && author.homepage.includes('github.com')) {
                    const githubUsername = this.extractGithubUsername(author.homepage);
                    if (githubUsername) {
                        avatarUrl = `https://github.com/${githubUsername}.png`;
                    }
                }

                // 如果没有 GitHub 头像，使用 DiceBear 生成
                if (!avatarUrl) {
                    avatarUrl = `https://api.dicebear.com/9.x/big-ears-neutral/svg?seed=${encodeURIComponent(author.name)}&scale=70&size=32`;
                }

                // 存入缓存
                this.avatarCache.set(cacheKey, avatarUrl);
                return avatarUrl;
            },

            extractGithubUsername(url) {
                try {
                    // 处理以 .md 结尾的 URL，例如 .../README.md
                    if (url.endsWith('.md')) {
                        // 尝试从 URL 中提取用户名，通常在 github.com 之后
                        const match = url.match(/github\.com\/([^\/]+)/);
                        return match ? match[1] : null;
                    }
                    
                    const match = url.match(/github\.com\/([^\/]+)/);
                    return match ? match[1] : null;
                } catch (e) {
                    return null;
                }
            }
        };

        const PopoverManager = {
            popover: null,
            overlay: null,
            storedScrollY: 0,
            
            init() {
                this.popover = document.getElementById('authorPopover');
                this.overlay = document.getElementById('popoverOverlay');
                
                this.overlay.addEventListener('click', () => this.hide());
                document.addEventListener('click', (e) => {
                    if (this.popover.classList.contains('active') && 
                        !this.popover.contains(e.target) && 
                        !e.target.closest('.author-avatar')) {
                        this.hide();
                    }
                });
            },
            
            show(targetElement, authorData) {
                if (!this.popover) this.init();
                
                // 锁定页面滚动
                this.storedScrollY = window.scrollY;
                Utils.style.disablePageScroll(this.storedScrollY);
                
                const { name, url, avatar } = authorData;
                const nameEl = document.getElementById('popoverName');
                const linkEl = document.getElementById('popoverLink');
                const avatarEl = document.getElementById('popoverAvatarImg');
                
                nameEl.textContent = name;
                avatarEl.src = avatar;
                
                if (url) {
                    linkEl.href = url;
                    linkEl.style.display = ''; 
                } else {
                    linkEl.style.display = 'none';
                }
                
                avatarEl.onerror = () => {
                    avatarEl.src = `https://api.dicebear.com/9.x/big-ears-neutral/svg?seed=${encodeURIComponent(name)}&scale=70&size=40`;
                };
                
                this.popover.classList.add('active');
                this.overlay.classList.add('active'); // 始终显示遮罩
                
                const isMobile = window.innerWidth <= 768;
                
                if (isMobile) {
                    this.popover.style.top = '';
                    this.popover.style.left = '';
                } else {
                    this.positionPopover(targetElement);
                }
            },
            
            positionPopover(targetElement) {
                const rect = targetElement.getBoundingClientRect();
                const popoverRect = this.popover.getBoundingClientRect();
                
                // 默认显示在上方
                let top = rect.top - popoverRect.height - 10;
                let left = rect.left; // 左对齐
                
                // 检查是否超出屏幕顶部
                if (top < 10) {
                    // 显示在下方
                    top = rect.bottom + 10;
                }
                
                // 检查是否超出屏幕右侧
                if (left + popoverRect.width > window.innerWidth - 10) {
                    left = window.innerWidth - popoverRect.width - 10;
                }
                
                // 检查是否超出屏幕左侧
                if (left < 10) {
                    left = 10;
                }
                
                this.popover.style.top = `${top}px`;
                this.popover.style.left = `${left}px`;
            },
            
            hide() {
                if (this.popover && this.popover.classList.contains('active')) {
                    this.popover.classList.remove('active');
                    this.overlay.classList.remove('active');
                    
                    // 恢复页面滚动
                    Utils.style.enablePageScroll(this.storedScrollY);
                }
            }
        };

        const PullToRefresh = {
            startY: 0,
            currentY: 0,
            isDragging: false,
            isRefreshing: false,
            threshold: 80,
            maxPull: 150,
            indicator: null,
            spinner: null,
            container: null,
            
            init() {
                this.indicator = document.getElementById('refreshIndicator');
                this.spinner = this.indicator.querySelector('.refresh-spinner');
                this.container = document.querySelector('.container');
                
                // 仅在触摸设备上启用
                if ('ontouchstart' in window) {
                    document.addEventListener('touchstart', this.handleStart.bind(this), { passive: false });
                    document.addEventListener('touchmove', this.handleMove.bind(this), { passive: false });
                    document.addEventListener('touchend', this.handleEnd.bind(this), { passive: false });
                }
            },
            
            handleStart(e) {
                // 只在页面顶部且没有正在刷新时触发
                if (window.scrollY <= 5 && !this.isRefreshing) {
                    this.startY = e.touches[0].clientY;
                    // 不立即设为 dragging，防止误触点击
                }
            },
            
            handleMove(e) {
                if (this.isRefreshing) return;
                
                const y = e.touches[0].clientY;
                const diff = y - this.startY;
                
                // 下拉且在顶部
                if (diff > 0 && window.scrollY <= 0) {
                    // 标记开始拖动
                    this.isDragging = true;
                    
                    // 阻止原生滚动（关键）
                    if (e.cancelable) {
                        e.preventDefault();
                    }
                    
                    // 阻尼效果计算
                    this.currentY = Math.min(this.maxPull, Math.pow(diff, 0.85));
                    
                    this.updateUI(this.currentY);
                } else {
                    // 如果向上推，重置
                    if (this.isDragging) {
                        this.isDragging = false;
                        this.resetUI();
                    }
                }
            },
            
            handleEnd(e) {
                if (!this.isDragging || this.isRefreshing) return;
                
                this.isDragging = false;
                
                if (this.currentY >= this.threshold) {
                    this.performRefresh();
                } else {
                    this.resetUI();
                }
            },
            
            updateUI(y) {
                // 移动指示器
                // -60 是初始的隐藏位置，下拉时 y 增加，指示器向下移动
                this.indicator.style.transform = `translateY(${y - 60}px)`;
                this.indicator.style.opacity = Math.min(1, y / this.threshold);
                
                // 移动主内容容器，跟随手指
                this.container.style.transform = `translateY(${y}px)`;
                
                // 旋转 Spinner
                const rotation = (y / this.threshold) * 360;
                this.spinner.style.transform = `rotate(${rotation}deg)`;
            },
            
            resetUI() {
                // 添加过渡效果以平滑回弹
                this.indicator.style.transition = 'transform 0.3s ease, opacity 0.3s ease';
                this.container.style.transition = 'transform 0.3s ease';
                
                // 重置位置
                this.indicator.style.transform = '';
                this.indicator.style.opacity = '';
                this.container.style.transform = '';
                
                this.currentY = 0;
                
                // 清除过渡属性以便下次拖动
                setTimeout(() => {
                    this.indicator.style.transition = '';
                    this.container.style.transition = '';
                }, 300);
            },
            
            async performRefresh() {
                this.isRefreshing = true;
                this.indicator.classList.add('refreshing');
                
                // 悬停状态
                this.indicator.style.transition = 'transform 0.3s ease';
                this.container.style.transition = 'transform 0.3s ease';
                
                // 保持在刷新位置
                // 内容下移 60px (指示器高度)
                this.container.style.transform = 'translateY(60px)';
                // 指示器显示在内容上方 (初始 -60 + 60 = 0，即视口顶部)
                this.indicator.style.transform = 'translateY(0px)'; 
                this.indicator.style.opacity = '1';
                
                // 震动反馈
                if (navigator.vibrate) navigator.vibrate(50);
                
                try {
                    // 重新获取数据
                    await DataManager.fetchData();
                } catch (error) {
                    console.error('刷新失败:', error);
                } finally {
                    // 延迟一点以展示完成状态
                    setTimeout(() => {
                        this.indicator.classList.remove('refreshing');
                        this.isRefreshing = false;
                        this.resetUI();
                    }, 800);
                }
            }
        };

        let pluginsData = null;
        let currentFilter = 'all';
        let currentBannerIndex = 0;
        let bannerInterval;
        let currentAnnouncementIndex = 0;
        let announcementInterval;
        let announcementScrollTimeout;
        let announcementSwitchTimeout;
        const isPWAMode = window.matchMedia('(display-mode: standalone)').matches || 
                         window.navigator.standalone === true || 
                         document.referrer.includes('android-app://');
        
        const ANNOUNCEMENT_INTERVAL = isPWAMode ? 6000 : 8000;
        const SCROLL_SPEED = isPWAMode ? 60 : 50;
        const WAIT_BEFORE_SCROLL = isPWAMode ? 400 : 500;
        const WAIT_AFTER_SCROLL = isPWAMode ? 2500 : 3000;
        let selectedCategory = 'all';
        let lastTouchTime = 0;
        
        let isTransitioning = false;
        let realIndex = 0;

        const Utils = {
            dom: {
                get(selector, parent = document) {
                    if (parent === document && !selector.startsWith('.') && !selector.startsWith('#') && !selector.includes(' ')) {
                        if (!CacheManager.elements.has(selector)) {
                            CacheManager.elements.set(selector, document.getElementById(selector));
                        }
                        return CacheManager.elements.get(selector);
                    }
                    return parent.querySelector(selector);
                },
                
                create(tag, options = {}) {
                    const element = document.createElement(tag);
                    Object.entries(options).forEach(([key, value]) => {
                        if (key === 'className') {
                            element.className = value;
                        } else if (key === 'textContent') {
                            element.textContent = value;
                        } else if (key === 'innerHTML') {
                            element.innerHTML = value;
                        } else {
                            element.setAttribute(key, value);
                        }
                    });
                    return element;
                },
                
                clear(element) {
                    if (typeof element === 'string') {
                        element = this.get(element);
                    }
                    if (element) {
                        element.innerHTML = '';
                    }
                }
            },
            
            image: {
                preload(src) {
                    return new Promise((resolve) => {
                        const img = new Image();
                        img.onload = () => resolve(img);
                        img.onerror = () => resolve(null);
                        img.src = src;
                    });
                }
            },
            
            format: {
                date(dateString) {
                    if (!dateString) return '';
                    const date = new Date(dateString);
                    const year = date.getFullYear();
                    const month = (date.getMonth() + 1).toString().padStart(2, '0');
                    const day = date.getDate().toString().padStart(2, '0');
                    const hours = date.getHours().toString().padStart(2, '0');
                    const minutes = date.getMinutes().toString().padStart(2, '0');
                    const seconds = date.getSeconds().toString().padStart(2, '0');
                    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
                },
                
                description(desc) {
                    if (!desc) return '';
                    return desc.replace(/\\n/g, '<br>');
                }
            },
            
            style: {
                applyStyles(element, styles) {
                    Object.assign(element.style, styles);
                },
                
                createStyleSheet(css) {
                    const style = document.createElement('style');
                    style.textContent = css;
                    document.head.appendChild(style);
                    return style;
                },
                
                getScrollbarWidth() {
                    return window.innerWidth - document.documentElement.clientWidth;
                },
                
                disablePageScroll(scrollY) {
                    const isMobile = window.innerWidth <= 768;
                    
                    if (isMobile) {
                        this.applyStyles(document.body, { overflow: 'hidden' });
                        this.applyStyles(document.documentElement, {
                            overscrollBehavior: 'none',
                            overscrollBehaviorY: 'none',
                            touchAction: 'none'
                        });
                    } else {
                        const scrollbarWidth = this.getScrollbarWidth();
                        const bodyStyles = {
                            overflow: 'hidden',
                            position: 'fixed',
                            top: `-${scrollY}px`,
                            width: '100%',
                            height: '100%',
                            overscrollBehavior: 'none',
                            overscrollBehaviorY: 'none',
                            touchAction: 'none'
                        };
                        
                        if (scrollbarWidth > 0) {
                            bodyStyles.paddingRight = `${scrollbarWidth}px`;
                        }
                        
                        this.applyStyles(document.body, bodyStyles);
                        this.applyStyles(document.documentElement, {
                            overscrollBehavior: 'none',
                            overscrollBehaviorY: 'none',
                            touchAction: 'none'
                        });
                    }
                },
                
                enablePageScroll(scrollY) {
                    const isMobile = window.innerWidth <= 768;
                    
                    if (isMobile) {
                        this.applyStyles(document.body, { overflow: '' });
                        this.applyStyles(document.documentElement, {
                            overscrollBehavior: '',
                            overscrollBehaviorY: '',
                            touchAction: ''
                        });
                    } else {
                        if (scrollY && scrollY !== '0') {
                            const targetY = parseInt(scrollY);
                            if (!isNaN(targetY) && targetY >= 0) {
                                document.body.style.position = '';
                                document.body.style.top = '';
                                window.scrollTo(0, targetY);
                            }
                        }
                        
                        const resetStyles = {
                            overflow: '', position: '', top: '', width: '', height: '',
                            paddingRight: '', overscrollBehavior: '', overscrollBehaviorY: '', touchAction: ''
                        };
                        
                        this.applyStyles(document.body, resetStyles);
                        this.applyStyles(document.documentElement, {
                            overscrollBehavior: '', overscrollBehaviorY: '', touchAction: ''
                        });
                    }
                }
            },
            
            touch: {
                getDistance(touches) {
                    if (touches.length < 2) return 0;
                    const dx = touches[0].clientX - touches[1].clientX;
                    const dy = touches[0].clientY - touches[1].clientY;
                    return Math.sqrt(dx * dx + dy * dy);
                },
                
                preventZoom(e) {
                    e.preventDefault();
                    e.stopPropagation();
                    e.stopImmediatePropagation();
                    return false;
                },
                
                createTouchHandler(config) {
                    let startX = 0, startY = 0, endX = 0, endY = 0;
                    let touchMoved = false, isSwiping = false;
                    
                    return {
                        start: (e) => {
                            if (config.onStart && !config.onStart(e)) return;
                            
                            startX = e.touches[0].clientX;
                            startY = e.touches[0].clientY;
                            touchMoved = false;
                            isSwiping = true;
                        },
                        
                        move: (e) => {
                            if (!isSwiping) return;
                            
                            endX = e.touches[0].clientX;
                            endY = e.touches[0].clientY;
                            
                            const deltaX = Math.abs(endX - startX);
                            const deltaY = Math.abs(endY - startY);
                            
                            if (deltaX > (config.threshold || 10) || deltaY > (config.threshold || 10)) {
                                touchMoved = true;
                            }
                            
                            if (config.onMove) {
                                config.onMove(e, { startX, startY, endX, endY, deltaX, deltaY });
                            }
                        },
                        
                        end: (e) => {
                            if (!isSwiping) return;
                            
                            isSwiping = false;
                            
                            if (config.onEnd) {
                                config.onEnd(e, { startX, startY, endX, endY, touchMoved });
                            }
                        },
                        
                        cancel: (e) => {
                            isSwiping = false;
                            if (config.onCancel) {
                                config.onCancel(e);
                            }
                        }
                    };
                },
                
                addSwipeListener(element, config) {
                    const handlers = this.createTouchHandler(config);
                    
                    element.addEventListener('touchstart', handlers.start, { passive: config.passive !== false });
                    element.addEventListener('touchmove', handlers.move, { passive: config.passive !== false });
                    element.addEventListener('touchend', handlers.end, { passive: config.passive !== false });
                    element.addEventListener('touchcancel', handlers.cancel, { passive: config.passive !== false });
                    
                    return handlers;
                }
            },
            
            image: {
                preload(src) {
                    return new Promise((resolve) => {
                        const img = new Image();
                        img.onload = () => resolve(img);
                        img.onerror = () => resolve(null);
                        img.src = src;
                    });
                },
                
                setLoadingStyle(element) {
                    element.style.backgroundColor = 'var(--loading-bg)';
                    element.style.minHeight = '120px';
                },
                
                clearLoadingStyle(element) {
                    element.style.backgroundColor = '';
                    element.style.minHeight = '';
                },
                
                async handleImageError(img, fallbackSrc, useFallbackStyle = false) {
                    // 使用统一缓存管理器
                    const cachedImage = await CacheManager.getCached(img.src);
                    if (cachedImage) {
                        img.src = cachedImage;
                    } else {
                        img.src = fallbackSrc;
                        if (useFallbackStyle) {
                            this.setLoadingStyle(img);
                        }
                    }
                }
            }
        };
        
        // 防缩放和触摸处理初始化
        (function preventZoomAndHandleTouch() {
            let lastTouchEnd = 0;
            let touchStartTime = 0;
            let initialDistance = 0;
            let isMultiTouch = false;
            
            // 防缩放触摸处理
            Utils.touch.addSwipeListener(document, {
                passive: false,
                onStart: (e) => {
                    touchStartTime = Date.now();
                    isMultiTouch = e.touches.length > 1;
                    
                    if (e.touches.length > 1) {
                        initialDistance = Utils.touch.getDistance(e.touches);
                        return !Utils.touch.preventZoom(e);
                    }
                    
                    const now = Date.now();
                    if (now - lastTouchEnd <= 300) {
                        return !Utils.touch.preventZoom(e);
                    }
                    return true;
                },
                onMove: (e) => {
                    if (e.touches.length > 1 || isMultiTouch) {
                        return Utils.touch.preventZoom(e);
                    }
                    
                    const bannerContainer = e.target.closest('.banner-container');
                    if (bannerContainer) {
                        return;
                    }
                },
                onEnd: (e) => {
                    lastTouchEnd = Date.now();
                    
                    if (isMultiTouch || e.touches.length > 0) {
                        isMultiTouch = e.touches.length > 1;
                        if (isMultiTouch) {
                            return Utils.touch.preventZoom(e);
                        }
                    }
                    
                    if (e.touches.length === 0) {
                        isMultiTouch = false;
                    }
                },
                onCancel: (e) => {
                    isMultiTouch = false;
                    if (e.touches.length > 1) {
                        return Utils.touch.preventZoom(e);
                    }
                }
            });
            
            // 阻止双击缩放
            document.addEventListener('dblclick', Utils.touch.preventZoom, { passive: false, capture: true });
            
            // 阻止鼠标滚轮缩放（Ctrl+滚轮）
            document.addEventListener('wheel', function(e) {
                if (e.ctrlKey) {
                    return Utils.touch.preventZoom(e);
                }
            }, { passive: false, capture: true });
            
            // 阻止键盘缩放（Ctrl + +/-）
            document.addEventListener('keydown', function(e) {
                if (e.ctrlKey && (e.key === '+' || e.key === '-' || e.key === '=' || e.key === '0')) {
                    return Utils.touch.preventZoom(e);
                }
            }, { passive: false, capture: true });
            
            // 阻止Safari手势缩放
            document.addEventListener('gesturestart', Utils.touch.preventZoom, { passive: false, capture: true });
            document.addEventListener('gesturechange', Utils.touch.preventZoom, { passive: false, capture: true });
            document.addEventListener('gestureend', Utils.touch.preventZoom, { passive: false, capture: true });
        })();
        
        // 样式初始化
        Utils.style.createStyleSheet(`
            * {
                touch-action: pan-y !important;
                -webkit-touch-callout: none !important;
                -webkit-user-select: none !important;
                -khtml-user-select: none !important;
                -moz-user-select: none !important;
                -ms-user-select: none !important;
                user-select: none !important;
            }
            input, textarea {
                -webkit-user-select: text !important;
                -khtml-user-select: text !important;
                -moz-user-select: text !important;
                -ms-user-select: text !important;
                user-select: text !important;
            }
            .banner-container {
                touch-action: pan-x pan-y !important;
            }
        `);
        
        // 搜索框键盘隐藏逻辑（使用触摸管理器）
        Utils.touch.addSwipeListener(document, {
            passive: true,
            threshold: 10,
            onStart: (e) => {
                return e.touches && e.touches.length === 1 && !e.target.closest('.banner-container');
            },
            onEnd: (e, { touchMoved }) => {
                if (!e.target.closest('.banner-container') && !touchMoved) {
                    const searchInput = Utils.dom.get('searchInput');
                    const isSearchRelated = e.target.closest('.search-container') || e.target.closest('.search-wrapper') || e.target === searchInput;
                    if (!isSearchRelated && document.activeElement === searchInput) {
                        searchInput.blur();
                    }
                }
            }
        });
        
        document.addEventListener('click', function(e) {
            const searchInput = Utils.dom.get('searchInput');
            if (e.target === searchInput || searchInput.contains(e.target)) {
                e.stopPropagation();
                return;
            }
            
            const isSearchRelated = e.target.closest('.search-container') || e.target.closest('.search-wrapper');
            if (isSearchRelated) {
                e.stopPropagation();
                return;
            }
            
            if (document.activeElement === searchInput) {
                searchInput.blur();
            }
        });
        
        const DOM = {
            _cache: {},
            
            _get(id) {
                if (!this._cache[id]) {
                    this._cache[id] = Utils.dom.get(id);
                }
                return this._cache[id];
            },
            
            get bannerWrapper() { return this._get('bannerWrapper'); },
            get bannerDots() { return this._get('bannerDots'); },
            get bannerPrev() { return this._get('bannerPrev'); },
            get bannerNext() { return this._get('bannerNext'); },
            get announcementText() { return this._get('announcementText'); },
            get searchInput() { return this._get('searchInput'); },
            get filterButton() { return this._get('filterButton'); },
            get filterModal() { return this._get('filterModal'); },
            get filterClose() { return this._get('filterClose'); },
            get filterOptions() { return this._get('filterOptions'); },
            get pluginsGrid() { return this._get('pluginsGrid'); }
        };

        // 数据管理器
        const DataManager = {
            // 错误消息配置
            errorMessages: {
                networkError: '网络响应不正常',
                cacheError: '网络不可用且缓存中无数据',
                loadingError: '加载数据失败，请重试。'
            },
            
            // 获取数据响应
            async getResponse() {
                try {
                    const response = await fetch(CACHE_CONFIG.DATA_FILE);
                    if (!response.ok) {
                        throw new Error(this.errorMessages.networkError);
                    }
                    return response;
                } catch (networkError) {
                    console.warn('网络请求失败，尝试从缓存获取数据:', networkError);
                    return await this.getCachedResponse();
                }
            },
            
            // 从缓存获取响应
            async getCachedResponse() {
                const cache = await caches.open(CACHE_CONFIG.CACHE_NAME);
                const response = await cache.match(CACHE_CONFIG.DATA_FILE) || 
                               await cache.match('./' + CACHE_CONFIG.DATA_FILE);
                if (!response) {
                    throw new Error(this.errorMessages.cacheError);
                }
                return response;
            },
            
            // 预加载轮播图图片
            async preloadBannerImages(banners) {
                if (!banners || banners.length === 0) return;
                
                const imagePromises = banners.map(banner => 
                    Utils.image.preload(banner.img)
                );
                
                await Promise.race([
                    Promise.all(imagePromises),
                    new Promise(resolve => setTimeout(resolve, CACHE_CONFIG.IMAGE_LOAD_TIMEOUT))
                ]);
            },
            
            clearExistingData() {
                Utils.dom.clear(DOM.bannerWrapper);
                Utils.dom.clear(DOM.bannerDots);
                Utils.dom.clear(DOM.filterOptions);
            },
            
            showState(message, isError = false) {
                Utils.dom.clear(DOM.pluginsGrid);
                const stateElement = Utils.dom.create('div', {
                    className: isError ? 'no-results error-state' : 'no-results',
                    textContent: message
                });
                DOM.pluginsGrid.appendChild(stateElement);
            },
            
            showLoadingState() {
                if (pluginsData) {
                    this.showState('数据加载中...');
                }
            },
            
            showErrorState() {
                this.showState(this.errorMessages.loadingError, true);
            },
            
            async fetchData() {
                const operations = [
                    () => this.showLoadingState(),
                    async () => {
                        const response = await this.getResponse();
                        return await response.json();
                    },
                    async (data) => {
                        pluginsData = data;
                        await this.preloadBannerImages(data.banners);
                    },
                    () => this.clearExistingData(),
                    () => initializeApp()
                ];
                
                try {
                    let result = null;
                    for (const operation of operations) {
                        result = await operation(result);
                    }
                    return true;
                } catch (error) {
                    console.error('获取数据失败:', error);
                    this.showErrorState();
                    return false;
                }
            }
        };
        
        async function fetchData() {
            return await DataManager.fetchData();
        }

        async function initializeApp() {
            await AppInitializer.mainInit();
        }
        
        function initializeAnnouncement() {
            if (pluginsData.notice && Array.isArray(pluginsData.notice) && pluginsData.notice.length > 0) {
                displayAnnouncement(0);
                currentAnnouncementIndex = 0;
                
                DOM.announcementText.style.cursor = 'pointer';
                DOM.announcementText.addEventListener('click', function() {
                    if (pluginsData.notice.length > 1) {
                        clearTimeout(announcementScrollTimeout);
                        clearTimeout(announcementSwitchTimeout);
                        currentAnnouncementIndex = (currentAnnouncementIndex + 1) % pluginsData.notice.length;
                        displayAnnouncement(currentAnnouncementIndex);
                    }
                });
                
                if (pluginsData.notice.length > 1) {
                    startAnnouncementCycle();
                }
            } else if (pluginsData.description) {
                displayAnnouncement(0, pluginsData.description);
            } else {
                displayAnnouncement(0, "欢迎使用插件中心");
            }
        }
        
        // 显示公告文字
        function displayAnnouncement(index, customText = null) {
            const text = customText || pluginsData.notice[index];
            
            DOM.announcementText.innerHTML = '';
            
            const textContent = Utils.dom.create('span', {
                className: 'announcement-text-content',
                textContent: text
            });
            DOM.announcementText.appendChild(textContent);
            
            DOM.announcementText.style.opacity = 1;
            
            // 重置文字位置
            textContent.style.transform = 'translateX(0)';
            textContent.style.transitionDuration = '0ms';
            
            setTimeout(() => {
                const containerWidth = announcementText.offsetWidth;
                const textWidth = textContent.offsetWidth;
                
                if (isPWAMode) {
                    console.log('PWA模式 - 容器宽度:', containerWidth, '文字宽度:', textWidth);
                }
                
                if (textWidth > containerWidth && containerWidth > 0) {
                    startTextScroll(textContent, containerWidth, textWidth);
                } else {
                    if (pluginsData.notice && pluginsData.notice.length > 1 && !customText) {
                        announcementSwitchTimeout = setTimeout(() => {
                            currentAnnouncementIndex = (currentAnnouncementIndex + 1) % pluginsData.notice.length;
                            displayAnnouncement(currentAnnouncementIndex);
                        }, WAIT_AFTER_SCROLL);
                    }
                }
            }, isPWAMode ? 100 : 50);
        }
        
        function startTextScroll(textElement, containerWidth, textWidth) {
            clearTimeout(announcementScrollTimeout);
            clearTimeout(announcementSwitchTimeout);
            
            // 等待后开始滚动
            announcementScrollTimeout = setTimeout(() => {
                const scrollDistance = textWidth - containerWidth;
                const scrollDuration = Math.max((scrollDistance / SCROLL_SPEED) * 1000, 1000); // 最少1秒滚动时间
                
                if (isPWAMode) {
                    console.log('PWA模式 - 滚动距离:', scrollDistance, '滚动时长:', scrollDuration);
                }
                
                // 设置滚动动画
                textElement.style.transitionProperty = 'transform';
                textElement.style.transitionTimingFunction = 'linear';
                textElement.style.transitionDuration = scrollDuration + 'ms';
                textElement.style.transform = `translateX(-${scrollDistance}px)`;
                
                // 滚动完成后等待，然后切换到下一条公告
                announcementSwitchTimeout = setTimeout(() => {
                    if (pluginsData.notice && pluginsData.notice.length > 1) {
                        currentAnnouncementIndex = (currentAnnouncementIndex + 1) % pluginsData.notice.length;
                        displayAnnouncement(currentAnnouncementIndex);
                    }
                }, scrollDuration + WAIT_AFTER_SCROLL);
                
            }, WAIT_BEFORE_SCROLL);
        }
        
        // 启动公告循环
        function startAnnouncementCycle() {
            // 这个函数现在主要用于处理点击事件后重新启动循环
            // 实际的循环逻辑在displayAnnouncement函数中处理
        }
        

        

        
        // 处理iOS键盘弹出问题
        function handleIOSKeyboard() {
            // 检测是否为iOS设备
            const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
            
            if (isIOS) {
                // 阻止iOS上输入框聚焦时的页面缩放
                document.addEventListener('touchstart', function(e) {
                    if (e.target === searchInput) {
                        // 防止双击缩放
                        const now = Date.now();
                        if (now - lastTouchTime < 300) {
                            e.preventDefault();
                        }
                        lastTouchTime = now;
                        e.stopPropagation();
                    }
                }, false);
                
                searchInput.addEventListener('touchmove', function(e) {
                    e.stopPropagation();
                });
            }
        }

        // 图片样式工具函数已合并到Utils.image中
        
        async function createBannerSlide(banner) {
            const slide = Utils.dom.create('div', {
                className: 'banner-slide'
            });
            
            const link = Utils.dom.create('a', {
                attributes: {
                    href: banner.url,
                    target: '_blank'
                }
            });
            
            // 添加点击事件处理，确保在所有模式下都能正确跳转
            link.addEventListener('click', function(e) {
                // 检查是否在PWA模式下运行
                const isPWAMode = window.matchMedia('(display-mode: standalone)').matches ||
                    window.navigator.standalone === true ||
                    window.location.search.includes('pwa=true');
                
                if (banner.url) {
                    e.preventDefault();
                    
                    if (isPWAMode) {
                        // 在PWA模式下，使用window.open在外部浏览器中打开链接
                        window.open(banner.url, '_blank');
                    } else {
                        // 在非PWA模式下，也使用window.open确保链接能够正确打开
                        window.open(banner.url, '_blank');
                    }
                }
            });
            
            const img = Utils.dom.create('img');
            img.alt = banner.name;
            
            Utils.image.setLoadingStyle(img);
            
            img.onload = function() {
                Utils.image.clearLoadingStyle(this);
            };
            
            img.onerror = async function() {
                await Utils.image.handleImageError(this, CacheManager.getDefaultBanner(), true);
            };
            
            img.src = banner.img;
            
            link.appendChild(img);
            slide.appendChild(link);
            
            return slide;
        }

        // 初始化轮播图
        async function initializeBanner() {
            if (!pluginsData.banners || pluginsData.banners.length === 0) {
                DOM.bannerWrapper.parentElement.style.display = 'none';
                return;
            }
            
            DOM.bannerWrapper.parentElement.style.display = 'block';
            
            // 按index排序轮播图
            const sortedBanners = [...pluginsData.banners].sort((a, b) => a.index - b.index);
            
            // 如果只有一张图片，使用简单模式
            if (sortedBanners.length === 1) {
                const fragment = document.createDocumentFragment();
                const dotsFragment = document.createDocumentFragment();
                
                try {
                    const slide = await createBannerSlide(sortedBanners[0]);
                    fragment.appendChild(slide);
                    
                    const dot = Utils.dom.create('div', {
                        className: 'banner-dot active'
                    });
                    dotsFragment.appendChild(dot);
                    
                    DOM.bannerWrapper.innerHTML = '';
                    DOM.bannerWrapper.appendChild(fragment);
                    DOM.bannerDots.innerHTML = '';
                    DOM.bannerDots.appendChild(dotsFragment);
                    
                    currentBannerIndex = 0;
                    realIndex = 0;
                    DOM.bannerWrapper.style.transform = 'translateX(0%)';
                    
                    initializeTouchSwipe();
                } catch (error) {
                    console.error('创建轮播图失败:', error);
                }
                return;
            }
            
            try {
                await initializeInfiniteBanner(sortedBanners);
            } catch (error) {
                console.error('初始化无限循环轮播图失败:', error);
            }
        }
        
        // 初始化无限循环轮播图
        async function initializeInfiniteBanner(banners) {
            const slidesCount = banners.length;
            
            // 创建无限循环结构：最后一张 + 所有图片 + 第一张
            const fragment = document.createDocumentFragment();
            const dotsFragment = document.createDocumentFragment();
            
            // 添加最后一张图片作为第一个slide（用于无限循环）
            const lastSlideClone = await createBannerSlide(banners[slidesCount - 1]);
            fragment.appendChild(lastSlideClone);
            
            // 添加所有原始图片
            for (let index = 0; index < banners.length; index++) {
                const banner = banners[index];
                const slide = await createBannerSlide(banner);
                fragment.appendChild(slide);
                
                const dot = document.createElement('div');
                dot.className = `banner-dot ${index === 0 ? 'active' : ''}`;
                dot.addEventListener('click', () => {
                    goToSlideInfinite(index);
                });
                dotsFragment.appendChild(dot);
            }
            
            // 添加第一张图片作为最后一个slide（用于无限循环）
            const firstSlideClone = await createBannerSlide(banners[0]);
            fragment.appendChild(firstSlideClone);
            
            // 更新DOM
            DOM.bannerWrapper.innerHTML = '';
            DOM.bannerWrapper.appendChild(fragment);
            DOM.bannerDots.innerHTML = '';
            DOM.bannerDots.appendChild(dotsFragment);
            
            // 设置初始位置为第一张真实图片
            currentBannerIndex = 1;
            realIndex = 0;
            DOM.bannerWrapper.style.transition = 'none';
            DOM.bannerWrapper.style.transform = `translateX(-100%)`;
            
            // 重新启用过渡效果
            setTimeout(() => {
                DOM.bannerWrapper.style.transition = 'transform 0.5s ease';
            }, 50);
            
            // 设置触摸事件
            initializeTouchSwipe();
            
            // 启动自动播放
            startBannerInterval();
        }
        
        // 启动轮播图自动播放
        function startBannerInterval() {
            clearInterval(bannerInterval);
            
            const slidesCount = getBannerSlidesCount();
            
            // 只有多张图片时才启动自动播放
            if (slidesCount > 1) {
                bannerInterval = setInterval(() => {
                    if (isInfiniteMode()) {
                        nextSlideInfinite();
                    } else {
                        nextSlide();
                    }
                }, 5000);
            }
        }

        // 轮播图切换控制器
        const BannerController = {
            // 切换到下一张
            next() {
                const slidesCount = this.getSlidesCount();
                if (slidesCount <= 1) return;
                
                if (this.isInfiniteMode()) {
                    nextSlideInfinite();
                } else {
                    currentBannerIndex = (currentBannerIndex + 1) % slidesCount;
                    this.goToSlide(currentBannerIndex);
                }
            },
            
            // 切换到上一张
            prev() {
                const slidesCount = this.getSlidesCount();
                if (slidesCount <= 1) return;
                
                if (this.isInfiniteMode()) {
                    prevSlideInfinite();
                } else {
                    currentBannerIndex = (currentBannerIndex - 1 + slidesCount) % slidesCount;
                    this.goToSlide(currentBannerIndex);
                }
            },
            
            // 跳转到指定位置
            goTo(index) {
                if (this.isInfiniteMode()) {
                    goToSlideInfinite(index);
                } else {
                    this.goToSlide(index);
                }
            },
            
            // 获取轮播图数量
            getSlidesCount() {
                if (pluginsData && pluginsData.banners && pluginsData.banners.length > 0) {
                    return pluginsData.banners.length;
                }
                return DOM.bannerWrapper.children.length || 1;
            },
            
            // 检查是否为无限循环模式
            isInfiniteMode() {
                return this.getSlidesCount() > 1 && DOM.bannerWrapper.children.length > this.getSlidesCount();
            },
            
            // 切换到指定轮播图
            goToSlide(index) {
                currentBannerIndex = index;
                
                // 确保过渡效果已启用
                DOM.bannerWrapper.style.transition = 'transform 0.5s ease';
                DOM.bannerWrapper.style.transform = `translateX(-${index * 100}%)`;
                
                // 更新指示点状态
                updateDots(index);
                
                // 重置自动轮播计时器
                startBannerInterval();
            },
            
            // 初始化触摸滑动（使用触摸管理器）
            initializeTouchSwipe() {
                // 如果已经初始化过，先清理旧的事件监听器
                if (DOM.bannerWrapper._touchHandlers) {
                    // 清理旧的触摸处理器（假设有清理方法）
                    DOM.bannerWrapper._touchHandlers = null;
                }
                
                // 使用新的触摸管理器
                const handlers = Utils.touch.addSwipeListener(DOM.bannerWrapper, {
                    passive: false,
                    threshold: 30,
                    onStart: (e) => {
                        const slidesCount = this.getSlidesCount();
                        if (slidesCount <= 1) return false;
                        
                        clearInterval(bannerInterval);
                        return true;
                    },
                    
                    onMove: (e, { startX, endX }) => {
                        if (this.getSlidesCount() <= 1) return;
                        
                        const diffX = endX - startX;
                        // 确保使用容器的实际宽度进行计算，避免在不同设备上出现偏差
                        const containerWidth = DOM.bannerContainer.offsetWidth || DOM.bannerWrapper.offsetWidth;
                        const translateX = -currentBannerIndex * 100 + (diffX / containerWidth * 100);
                        
                        // 限制滑动范围，防止显示多张图片
                        const maxTranslateX = 0;
                        const minTranslateX = -(this.getSlidesCount() - 1) * 100;
                        const clampedTranslateX = Math.max(minTranslateX, Math.min(maxTranslateX, translateX));
                        
                        DOM.bannerWrapper.style.transition = 'none';
                        DOM.bannerWrapper.style.transform = `translateX(${clampedTranslateX}%)`;
                        
                        if (e.target.closest('.banner-container')) {
                            e.preventDefault();
                        }
                    },
                    
                    onEnd: (e, { startX, endX, touchMoved }) => {
                        if (this.getSlidesCount() <= 1) return;
                        
                        const diffX = endX - startX;
                        DOM.bannerWrapper.style.transition = 'transform 0.5s ease';
                        
                        if (touchMoved && Math.abs(diffX) > 30) {
                            if (diffX > 0) {
                                this.prev();
                            } else {
                                this.next();
                            }
                        } else {
                            if (this.isInfiniteMode()) {
                                DOM.bannerWrapper.style.transform = `translateX(-${currentBannerIndex * 100}%)`;
                            } else {
                                this.goToSlide(currentBannerIndex);
                            }
                        }
                        
                        startBannerInterval();
                    },
                    
                    onCancel: () => {
                        if (this.getSlidesCount() <= 1) return;
                        
                        DOM.bannerWrapper.style.transition = 'transform 0.5s ease';
                        
                        if (this.isInfiniteMode()) {
                            DOM.bannerWrapper.style.transform = `translateX(-${currentBannerIndex * 100}%)`;
                        } else {
                            this.goToSlide(currentBannerIndex);
                        }
                        
                        startBannerInterval();
                    }
                });
                
                // 保存引用
                DOM.bannerWrapper._touchHandlers = handlers;
            }
        };
        
        // 保持向后兼容的函数
        function nextSlide() { BannerController.next(); }
        function prevSlide() { BannerController.prev(); }
        function goToSlide(index) { BannerController.goToSlide(index); }
        function getBannerSlidesCount() { return BannerController.getSlidesCount(); }
        function isInfiniteMode() { return BannerController.isInfiniteMode(); }
        function initializeTouchSwipe() { BannerController.initializeTouchSwipe(); }
        
        // 无限循环切换的通用处理函数
        function handleInfiniteSlide(direction) {
            if (isTransitioning) return;
            
            const slidesCount = getBannerSlidesCount();
            if (slidesCount <= 1) return;
            
            isTransitioning = true;
            currentBannerIndex += direction;
            
            DOM.bannerWrapper.style.transform = `translateX(-${currentBannerIndex * 100}%)`;
            
            // 检查边界条件
            const isAtEnd = (direction > 0 && currentBannerIndex === slidesCount + 1) ||
                           (direction < 0 && currentBannerIndex === 0);
            
            if (isAtEnd) {
                setTimeout(() => {
                    DOM.bannerWrapper.style.transition = 'none';
                    if (direction > 0) {
                        currentBannerIndex = 1;
                        realIndex = 0;
                    } else {
                        currentBannerIndex = slidesCount;
                        realIndex = slidesCount - 1;
                    }
                    DOM.bannerWrapper.style.transform = `translateX(-${currentBannerIndex * 100}%)`;
                    setTimeout(() => {
                        DOM.bannerWrapper.style.transition = 'transform 0.5s ease';
                        isTransitioning = false;
                    }, 50);
                }, 500);
            } else {
                setTimeout(() => {
                    isTransitioning = false;
                }, 500);
                realIndex = (realIndex + direction + slidesCount) % slidesCount;
            }
            
            updateDots();
        }
        
        // 无限循环下一张
        function nextSlideInfinite() {
            handleInfiniteSlide(1);
        }
        
        // 无限循环上一张
        function prevSlideInfinite() {
            handleInfiniteSlide(-1);
        }
        
        // 跳转到指定slide（无限循环版本）
        function goToSlideInfinite(index) {
            if (isTransitioning) return;
            
            const slidesCount = getBannerSlidesCount();
            
            isTransitioning = true;
            realIndex = index;
            currentBannerIndex = index + 1; // 加1是因为第一个是克隆的最后一张
            
            DOM.bannerWrapper.style.transform = `translateX(-${currentBannerIndex * 100}%)`;
            
            setTimeout(() => {
                isTransitioning = false;
            }, 500);
            
            updateDots();
            startBannerInterval();
        }
        
        // 更新指示点
        function updateDots(activeIndex = realIndex) {
            const dots = DOM.bannerDots.querySelectorAll('.banner-dot');
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === activeIndex);
            });
        }

        // 初始化筛选选项
        function initializeFilterOptions() {
            // 清空现有选项，避免重复创建
            Utils.dom.clear(DOM.filterOptions);
            
            // 收集所有唯一的标签
            const allTags = new Set();
            pluginsData.lists.forEach(plugin => {
                if (plugin.tag && Array.isArray(plugin.tag)) {
                    plugin.tag.forEach(tag => allTags.add(tag));
                }
            });
            
            // 创建筛选选项的通用函数
            const createFilterOption = (text, value, isActive = false) => {
                const option = Utils.dom.create('div', {
                    className: `filter-option${isActive ? ' active' : ''}`,
                    textContent: text,
                    'data-value': value
                });
                option.addEventListener('click', function() {
                    applyFilter(this);
                });
                return option;
            };
            
            // 创建"全部"选项
            DOM.filterOptions.appendChild(createFilterOption('全部', 'all', true));
            
            // 创建其他标签选项
            Array.from(allTags).sort().forEach(tag => {
                DOM.filterOptions.appendChild(createFilterOption(tag, tag));
            });
        }
        
        // 应用筛选条件
        function applyFilter(optionElement) {
            // 移除所有选项的active类
            const allOptions = DOM.filterOptions.querySelectorAll('.filter-option');
            allOptions.forEach(option => option.classList.remove('active'));
            
            // 为当前选项添加active类
            optionElement.classList.add('active');
            
            // 更新当前筛选条件
            currentFilter = optionElement.dataset.value;
            
            // 渲染筛选结果
            renderPlugins();
        }

        // 渲染插件列表
        function renderPlugins() {
            const searchTerm = DOM.searchInput.value.toLowerCase().trim();
            
            // 过滤并排序插件
            let filteredPlugins = pluginsData.lists.filter(plugin => {
                // 搜索过滤 - 只搜索插件标题
                const nameMatch = plugin.name.toLowerCase().includes(searchTerm);
                
                // 类别过滤
                const tagMatch = currentFilter === 'all' ||
                    (plugin.tag && Array.isArray(plugin.tag) && plugin.tag.includes(currentFilter));
                
                return nameMatch && tagMatch;
            });
            
            // 按index排序
            filteredPlugins.sort((a, b) => {
                if (a.index !== undefined && b.index !== undefined) {
                    return a.index - b.index;
                }
                if (a.index !== undefined) return -1;
                if (b.index !== undefined) return 1;
                return 0;
            });
            
            // 清空插件网格
            Utils.dom.clear(DOM.pluginsGrid);
            
            // 如果没有结果
            if (filteredPlugins.length === 0) {
                const noResults = Utils.dom.create('div', {
                    className: 'no-results',
                    textContent: '没有找到匹配的插件'
                });
                DOM.pluginsGrid.appendChild(noResults);
                return;
            }
            
            // 渲染插件卡片
            filteredPlugins.forEach(plugin => {
                const card = Utils.dom.create('div', {
                    className: 'plugin-card'
                });
                
                const formattedDesc = Utils.format.description(plugin.desc);
                const formattedDate = `${Utils.format.date(plugin.date)}`;
                
                // 生成作者头像 HTML
                let authorsHtml = '';
                if (plugin.author && Array.isArray(plugin.author)) {
                    authorsHtml = '<div class="plugin-authors">';
                    plugin.author.forEach(author => {
                        const avatarUrl = AuthorManager.getAvatar(author);
                        
                        // Always interactive, passing empty string if no homepage
                        const authorData = JSON.stringify({
                            name: author.name,
                            url: author.homepage || '',
                            avatar: avatarUrl
                        });
                        
                        // Escape single quotes in JSON string to prevent breaking the onclick attribute
                        const safeAuthorData = authorData.replace(/'/g, "&#39;");

                        authorsHtml += `
                            <img src="${avatarUrl}" 
                                    alt="${author.name}" 
                                    title="${author.name}" 
                                    class="author-avatar interactive" 
                                    loading="lazy"
                                    onclick='PopoverManager.show(this, ${safeAuthorData})'>
                        `;
                    });
                    authorsHtml += '</div>';
                }

                card.innerHTML = `
                    <div class="plugin-header">
                        <div class="plugin-icon">
                            <img data-src="${plugin.icon}" alt="${plugin.name}" class="lazy-icon" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 60' width='60' height='60'%3E%3Crect width='60' height='60' fill='%23f0f0f0' rx='14'/%3E%3C/svg%3E">
                        </div>
                        <div class="plugin-info">
                            <div class="plugin-name">${plugin.name}</div>
                            <div class="plugin-date">${formattedDate}</div>
                        </div>
                    </div>
                    <div class="plugin-description">${formattedDesc}</div>
                    <div class="plugin-footer"></div>
                    ${authorsHtml}
                    <a href="${plugin.url}" class="plugin-install">安装</a>
                `;
                
                DOM.pluginsGrid.appendChild(card);
                
                // 启用图标懒加载
                const imgElement = card.querySelector('.lazy-icon');
                iconLazyLoader.observe(imgElement);
            });
        }

        // 事件管理器
        const EventManager = {
            // 事件配置映射
            eventMap: [
                // 轮播图控制事件
                { element: 'bannerPrev', event: 'click', handler: () => BannerController.prev() },
                { element: 'bannerNext', event: 'click', handler: () => BannerController.next() },
                
                // 搜索框事件
                { element: 'searchInput', event: 'input', handler: () => renderPlugins() },
                { element: 'searchInput', event: 'keydown', handler: (e) => {
                    if (e.key === 'Enter' || e.keyCode === 13) {
                        e.preventDefault();
                        DOM.searchInput.blur();
                    }
                }},
                { element: 'searchInput', event: 'focus', handler: function(e) {
                    // 防止iOS缩放
                    document.body.style.fontSize = '16px';
                    document.documentElement.style.touchAction = 'pan-x pan-y';
                    
                    // 设置光标位置到末尾
                    setTimeout(() => {
                        if (document.activeElement === this) {
                            const length = this.value.length;
                            this.setSelectionRange(length, length);
                        }
                    }, 10);
                }},
                { element: 'searchInput', event: 'click', handler: function(e) {
                    const clickX = e.offsetX || e.layerX;
                    const paddingLeft = 38;
                    
                    // 点击搜索图标区域时，光标移到开头
                    if (clickX <= paddingLeft) {
                        setTimeout(() => {
                            this.setSelectionRange(0, 0);
                        }, 0);
                    }
                }},
                { element: 'searchInput', event: 'blur', handler: () => {
                    // 恢复默认样式
                    document.body.style.fontSize = '';
                    document.documentElement.style.touchAction = '';
                }},
                { element: 'searchInput', event: 'dblclick', handler: (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    return false;
                }},
                
                // 筛选功能事件
                { element: 'filterButton', event: 'click', handler: () => EventManager.handlers.filter.open() },
                { element: 'filterClose', event: 'click', handler: () => EventManager.handlers.filter.close() },
                { element: 'filterModal', event: 'click', handler: (e) => EventManager.handlers.filter.modalClick(e) },
                { element: 'filterModal', event: 'touchend', handler: (e) => EventManager.handlers.filter.modalClick(e) }
            ],
            
            // 筛选功能处理器
            handlers: {
                filter: {
                    // 禁用页面滚动的通用函数
                    disablePageScroll(scrollY) {
                        Utils.style.disablePageScroll(scrollY);
                        
                        const modalContent = Utils.dom.get('.filter-modal-content', DOM.filterModal);
                        if (modalContent) {
                            modalContent.style.touchAction = 'pan-y';
                        }
                    },
                    
                    enablePageScroll(scrollY) {
                        Utils.style.enablePageScroll(scrollY);
                        
                        const modalContent = Utils.dom.get('.filter-modal-content', DOM.filterModal);
                        if (modalContent) {
                            modalContent.style.touchAction = '';
                        }
                    },
                    
                    open: () => {
                        // 记录当前滚动位置
                        const scrollY = window.scrollY;
                        
                        // 显示弹窗
                        DOM.filterModal.style.display = 'flex';
                        
                        // 禁止页面滚动
                        EventManager.handlers.filter.disablePageScroll(scrollY);
                        
                        // 阻止触摸滚动事件
                        document.addEventListener('touchstart', EventManager.handlers.filter.preventScroll, { passive: false });
                        document.addEventListener('touchmove', EventManager.handlers.filter.preventScroll, { passive: false });
                        document.addEventListener('wheel', EventManager.handlers.filter.preventScroll, { passive: false });
                        

                        
                        // 存储滚动位置供恢复使用
                        DOM.filterModal.dataset.scrollY = scrollY;
                        
                        // 添加ESC键关闭功能
                        document.addEventListener('keydown', EventManager.handlers.filter.handleKeydown);
                    },
                    close: () => {
                        // 获取存储的滚动位置
                        const scrollY = DOM.filterModal.dataset.scrollY;
                        
                        // 隐藏弹窗
                        DOM.filterModal.style.display = 'none';
                        
                        // 恢复页面滚动
                        EventManager.handlers.filter.enablePageScroll(scrollY);
                        
                        // 移除事件监听器
                        document.removeEventListener('touchstart', EventManager.handlers.filter.preventScroll, { passive: false });
                        document.removeEventListener('touchmove', EventManager.handlers.filter.preventScroll, { passive: false });
                        document.removeEventListener('wheel', EventManager.handlers.filter.preventScroll, { passive: false });
                        document.removeEventListener('keydown', EventManager.handlers.filter.handleKeydown);
                        

                    },
                    modalClick: (e) => {
                        e.stopPropagation();
                        
                        const target = e.target || (e.touches && e.touches[0] ? document.elementFromPoint(e.touches[0].clientX, e.touches[0].clientY) : null);
                        
                        if (target && !target.closest('.filter-modal-content')) {
                            EventManager.handlers.filter.close();
                        }
                    },
                    preventScroll: (e) => {
                        if (!e.target.closest('.filter-modal-content')) {
                            e.preventDefault();
                            e.stopPropagation();
                            return false;
                        }
                        
                        if (e.type === 'touchstart' || e.type === 'touchmove') {
                            const modalContent = e.target.closest('.filter-modal-content');
                            if (modalContent && modalContent.scrollTop <= 0) {
                                if (e.type === 'touchmove' && e.touches && e.touches.length > 0) {
                                    const touch = e.touches[0];
                                    const startY = modalContent.dataset.startY || touch.clientY;
                                    if (touch.clientY > startY) {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        return false;
                                    }
                                }
                                if (e.type === 'touchstart') {
                                    modalContent.dataset.startY = e.touches[0].clientY;
                                }
                            }
                        }
                    },
                    // 处理键盘事件
                    handleKeydown: (e) => {
                        if (e.key === 'Escape' || e.keyCode === 27) {
                            EventManager.handlers.filter.close();
                        }
                    }
                }
            },
            
            // 绑定所有事件监听器
            bindAll() {
                this.eventMap.forEach(({ element, event, handler }) => {
                    DOM[element]?.addEventListener(event, handler);
                });
            },
            
            unbindAll() {
                this.eventMap.forEach(({ element, event, handler }) => {
                    DOM[element]?.removeEventListener(event, handler);
                });
            }
        };
        
        function addEventListeners() {
            EventManager.bindAll();
        }

        const AppInitializer = {
            phases: {
                preload: [
                    'setupViewport',
                    'setupAnnouncement', 
                    'createBannerPlaceholder',
                    'showLoadingState'
                ],
                main: [
                    'setTitle',
                    'initializeAnnouncement',
                    'initializeBanner',
                    'initializeFilterOptions',
                    'renderPlugins',
                    'bindEvents',
                    'handleIOSKeyboard',
                    'initPullToRefresh'
                ]
            },
            
            async preloadInit() {
                for (const method of this.phases.preload) {
                    await this[method]();
                }
            },
            
            async mainInit() {
                for (const method of this.phases.main) {
                    await this[method]();
                }
            },
            
            setupViewport() {
                const isMobileDevice = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
                const isIOSDevice = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
                
                if (isMobileDevice) {
                    const metaViewport = document.querySelector('meta[name="viewport"]');
                    if (metaViewport && !metaViewport.content.includes('user-scalable=no')) {
                        const content = isIOSDevice 
                            ? 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no'
                            : 'width=device-width, initial-scale=1.0, user-scalable=no';
                        metaViewport.content = content;
                    }
                }
            },
            
            setupAnnouncement() {
                Utils.dom.clear(DOM.announcementText);
                DOM.announcementText.style.opacity = 0;
            },
            
            createBannerPlaceholder() {
                if (DOM.bannerWrapper.innerHTML !== '') return;
                
                const placeholderSlide = Utils.dom.create('div', {
                    className: 'banner-slide loading-placeholder',
                    style: {
                        backgroundColor: 'var(--loading-bg)',
                        minHeight: this.getResponsiveHeight()
                    }
                });
                
                const loadingIndicator = Utils.dom.create('div', {
                    className: 'loading-indicator',
                    textContent: '加载中...',
                    style: {
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        color: '#999',
                        fontSize: '14px'
                    }
                });
                
                placeholderSlide.appendChild(loadingIndicator);
                DOM.bannerWrapper.appendChild(placeholderSlide);
                

                BannerController.initializeTouchSwipe();
                
                // 创建占位点
                const placeholderDot = Utils.dom.create('div', {
                    className: 'banner-dot active'
                });
                DOM.bannerDots.appendChild(placeholderDot);
            },
            
            showLoadingState() {
                Utils.dom.clear(DOM.pluginsGrid);
                const loadingElement = Utils.dom.create('div', {
                    className: 'no-results',
                    textContent: '数据加载中...'
                });
                DOM.pluginsGrid.appendChild(loadingElement);
            },
            
            getResponsiveHeight() {
                const deviceWidth = window.innerWidth;
                return deviceWidth <= 480 ? '120px' : deviceWidth <= 768 ? '150px' : '180px';
            },
            
            setTitle() {
                if (pluginsData?.name) {
                    document.title = pluginsData.name;
                }
            },
            
            initializeAnnouncement() {
                return initializeAnnouncement();
            },
            
            async initializeBanner() {
                return await initializeBanner();
            },
            
            initializeFilterOptions() {
                return initializeFilterOptions();
            },
            
            renderPlugins() {
                return renderPlugins();
            },
            
            bindEvents() {
                return addEventListeners();
            },
            

            
            // 处理iOS键盘
            handleIOSKeyboard() {
                return handleIOSKeyboard();
            },
            
            // 初始化下拉刷新
            initPullToRefresh() {
                PullToRefresh.init();
            }
        };
        
        document.addEventListener('DOMContentLoaded', async function() {
            await AppInitializer.preloadInit();
            
            await DataManager.fetchData();
        });
    </script>
    
    <footer class="footer">
        <div class="container">
            <p class="copyright">Copyright © 2025 iKelee. All rights reserved. Made with ❤️</p>
            <div class="links">
                <a href="https://github.com/luestr/ProxyResource" target="_blank" class="footer-link">GitHub</a>
                <a href="https://t.me/ibilibili" target="_blank" class="footer-link">Telegram</a>
            </div>
        </div>
    </footer>
    
    <script>
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', async function() {
                try {
                    const registration = await navigator.serviceWorker.register('./sw.js');
                    console.log('ServiceWorker registration successful with scope: ', registration.scope);
                    
                    registration.addEventListener('updatefound', () => {
                        const newWorker = registration.installing;
                        console.log('New Service Worker found, installing...');
                        
                        newWorker.addEventListener('statechange', () => {
                            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                                console.log('New Service Worker installed, ready to activate');

                            }
                        });
                    });
                    
                    navigator.serviceWorker.addEventListener('controllerchange', () => {
                        if (navigator.serviceWorker.controller) {
                            console.log('Service Worker controller changed, reloading page...');
                            window.location.reload();
                        }
                    });
                    
                } catch (err) {
                    console.error('ServiceWorker registration failed: ', err);
                }
            });
        }
        
        let deferredPrompt;
        const installButton = document.createElement('button');
        installButton.textContent = '安装应用';
        installButton.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background-color: var(--accent-color);
            color: white;
            border: none;
            border-radius: 25px;
            padding: 12px 20px;
            font-size: 14px;
            font-weight: 600;
            cursor: pointer;
            box-shadow: 0 4px 12px rgba(0, 122, 255, 0.3);
            z-index: 1000;
            display: none;
            transition: all 0.3s ease;
        `;
        
        installButton.addEventListener('click', async () => {
            if (deferredPrompt) {
                deferredPrompt.prompt();
                const { outcome } = await deferredPrompt.userChoice;
                console.log(`User response to the install prompt: ${outcome}`);
                deferredPrompt = null;
                installButton.style.display = 'none';
            }
        });
        
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            deferredPrompt = e;
            installButton.style.display = 'block';
            document.body.appendChild(installButton);
        });
        
        window.addEventListener('appinstalled', () => {
            console.log('PWA was installed');
            installButton.style.display = 'none';
            deferredPrompt = null;
        });
    </script>
    <script>
        // 特别声明弹窗逻辑
        (function() {
            const overlay = document.getElementById('disclaimerOverlay');
            const agreeBtn = document.getElementById('disclaimerAgree');

            // 使用 localStorage：首次打开页面后不再显示
            if (!localStorage.getItem('disclaimer_agreed')) {
                overlay.classList.add('active');
            }

            agreeBtn.addEventListener('click', function() {
                localStorage.setItem('disclaimer_agreed', '1');
                overlay.classList.remove('active');
            });

        })();
    </script>
</body>
</html>