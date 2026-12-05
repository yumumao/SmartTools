/* ============================================================
   data.js  —  收藏夹数据
   只需编辑此文件即可增删改收藏内容，无需修改页面代码

   卡片 type：
     'simple'         — 整卡点击打开 url
     'desc-clickable' — 卡片打开 url，描述文字打开 descUrl
     'expandable'     — 带展开子菜单（subCards）
                        描述可用 desc（纯文本）或 descClickable + descUrl（可点击链接）

   子卡片：
     两行式  { icon, title, desc, url }
     紧凑式  { icon, content, url }
     图片图标用 iconImg 代替 icon；本地跳转加 isLocal: true

   图标 icon 的三种写法：
     1. Emoji / 文字
        icon: '🔥'
        icon: 'AI'

     2. 图片链接（使用 iconImg 字段代替 icon）
        iconImg: 'https://example.com/logo.png'

     3. 内联 SVG（使用 icon 字段，值为 SVG 字符串，SVG 字符串必须写在同一行）
        单行写法（普通引号）：
          icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">...</svg>'

   SVG 图标注意事项：
     - SVG 必须写成单行字符串，多行写法可能导致 JS 解析失败
     - 必须包含 xmlns="http://www.w3.org/2000/svg" 和 viewBox
     - 避免使用 <linearGradient> 等带 id 的元素，若使用请确保 id 全局唯一
     - CSS 中 .link-icon-svg svg 需设为 width/height: 100% 以匹配图片图标大小
     - 建议 viewBox 统一用 "0 0 128 128"，保持图标风格一致

   Section 字段：
     builtin: true=内置不可删 / false=自定义可删
     key:     唯一标识（内置项锁死，对应旧变量名）
     kind:    'card' | 'email' | 'contact'
     dynamic: 是否启用卡片展开/折叠
     visible: 用户可关闭显示
     label:   用户可改名 | defaultLabel: 用于恢复默认
   ============================================================ */

/* ============================================================
   ⚠️ 以下 __META__ 区块由 scripts/update-timestamp.js 自动维护
      请勿手动编辑，手动改也会被下一次脚本运行覆盖
   ============================================================ */

/* __META_START__ */
window.APP_DATA_META = {
    version:   '2026-12-05-003',
    updatedAt: '2026-12-05T19:33:46.994Z',
    source:    'github'
};
/* __META_END__ */

var sections = [
    // ==================== ☁️ 在线U盘 ====================
    {
        builtin: true,
        key: 'usbDriveData',
        kind: 'card',
        dynamic: false,
        label: '☁️ 在线U盘',
        visible: true,
        cards: [
            {
                icon: '👩🏻‍🏫',
                id: 'lty-xinhua',
                title: 'lty在线U盘(新华)',
                url: 'https://www.jianguoyun.com/p/DTPAg6sQptHYCBjA6_YFIAA',
                type: 'expandable',
                descClickable: 'to2.top/xh',
                descUrl: 'http://mrr.cc/xh',
                subCards: [
                    {
                        icon: '👩‍🎓',
                        title: 'lty在线U盘(论文)',
                        desc: 'to2.top/lw',
                        url: 'https://www.jianguoyun.com/p/Db53hT4QptHYCBifoK4GIAA'
                    },
                    {
                        icon: '👩🏻‍⚖️',
                        title: 'lty在线U盘(隆安)',
                        url: 'https://www.jianguoyun.com/p/DQ0EyaEQptHYCBj9ivkFIAA',
                        descClickable: 'to2.top/la',
                        descUrl: 'http://mrr.cc/la',
                        desc: 'to2.top/la'
                    }
                ]
            },
            {
                icon: '💾',
                id: 'zz',
                title: 'zz在线U盘',
                url: 'https://www.jianguoyun.com/p/DRNDENoQyu2zDBjYlZ0GIAA',
                type: 'expandable',
                descClickable: 'to2.top/u',
                descUrl: 'http://to2.top/u',
                subCards: [
                    {
                        icon: '📤',
                        title: '临时上传分享',
                        desc: 'f66.fun/fun mrr.cc/cc(密码：zz1001)',
                        url: 'https://www.jianguoyun.com/p/DemLEOwQpYHpBRiwtscFIAA'
                    },
                    {
                        icon: '📥',
                        title: '临时加密上传',
                        desc: 'n29.net/net (密码：临时ZZ67)',
                        url: 'https://www.jianguoyun.com/p/Das4Xf8QpYHpBRj68J8GIAA'
                    },
                    {
                        icon: '📁',
                        title: '在线U备用',
                        desc: 'mrr.cc/u或n29.net/u',
                        url: 'https://www.jianguoyun.com/p/DRNDENoQyu2zDBjYlZ0GIAA'
                    }
                ]
            },
            {
                iconImg: 'https://s2.loli.net/2025/12/05/Vpak4IGSEnACDrJ.png',
                id: 'oplist',
                title: 'Oplist云硬盘',
                url: 'https://o.n29.net/',
                type: 'expandable',
                descClickable: 'n29.net',
                descUrl: 'https://n29.net/',
                subCards: [
                    {
                        iconImg: 'https://s2.loli.net/2025/12/05/PvpkEh6MwlaB5Rf.png',
                        title: '云硬盘',
                        desc: 'w.n29.net',
                        url: 'https://992929.xyz/'
                    },
                    {
                        icon: '💽',
                        title: '备用地址',
                        desc: 'n29.net/29',
                        url: 'http://92999.top:2999/',
                        hidden: true
                    },
                    {
                        icon: '🌳',
                        title: '永硕E盘',
                        desc: 'cccpan.com',
                        url: 'http://yumumao.ysepan.com/'
                    },
                    {
                        icon: '🖼',
                        title: '图床',
                        desc: 's.ee',
                        url: 'https://s.ee/'
                    }
                ]
            }
        ]
    },
    // ==================== 📚 授课资料 ====================
    {
        builtin: true,
        key: 'teachingData',
        kind: 'card',
        dynamic: false,
        label: '📚 授课资料',
        visible: true,
        cards: [
            {
                id: 'chaoxing',
                icon: '👨‍⚕',
                title: '超星平台',
                url: 'https://gdpu.fanya.chaoxing.com/',
                type: 'expandable',
                descClickable: '广药@超星',
                descUrl: 'https://gdpu.fanya.chaoxing.com/',
                subCards: [
                    {
                        icon: '🩺',
                        title: '超星-生理学1',
                        desc: 'f66.fun/mooc1',
                        url: 'https://mooc1.chaoxing.com/mooc-ans/course/214155769.html'
                    },
                    {
                        icon: '🧫',
                        title: '超星-生理学2',
                        desc: 'f66.fun/mooc',
                        url: 'https://mooc1-2.chaoxing.com/mooc-ans/course/214155769.html'
                    },
                    {
                        icon: '🏛️',
                        title: '融合门户',
                        desc: 'portal.gdpu.edu.cn/#/index',
                        url: 'https://portal.gdpu.edu.cn/#/index'
                    },
                    {
                        icon: '🌐',
                        title: '校园网登录',
                        desc: '172.21.199.252',
                        url: 'http://172.21.199.252/'
                    }
                ]
            },
            {
                id: 'ppt',
                icon: '👨🏻‍🏫',
                title: '生理学PPT',
                url: 'https://www.jianguoyun.com/p/DczPqnIQyu2zDBi3oYMGIAA',
                type: 'expandable',
                descClickable: 'f66.fun/slx',
                descUrl: 'http://f66.fun/slx',
                subCards: [
                    {
                        icon: '👨🏻‍🔬',
                        title: '广药实验视频',
                        desc: 'f66.fun/ve',
                        url: 'https://www.jianguoyun.com/p/DRHT5LcQzLmCCRj5x6kF'
                    },
                    {
                        icon: '🐰',
                        title: '其他实验视频',
                        desc: '其他操作视频',
                        url: 'https://www.jianguoyun.com/p/DYsBRugQzLmCCRjd74AG'
                    },
                    {
                        icon: '🩺',
                        title: '生理知识大纲',
                        desc: '关联临床知识',
                        url: 'tools/slxzsd.html?from=index',
                        isLocal: true
                    },
                    {
                        icon: '🚑',
                        title: '急救知识',
                        desc: 'f66.fun/aid',
                        url: 'https://www.jianguoyun.com/p/DdCoU9cQzLmCCRia2bgFIAA'
                    }
                ]
            },
            {
                id: 'medical-tools',
                icon: '🏥',
                title: '在线医学工具',
                url: 'https://www.medsci.cn/medsci-tools',
                type: 'expandable',
                desc: '算/表/统',
                subCards: [
                    {
                        icon: '💉',
                        title: '梅斯医学计算器',
                        desc: 'm.medsci.cn/scale/index.do',
                        url: 'https://m.medsci.cn/scale/index.do'
                    },
                    {
                        icon: '💊',
                        title: '用药助手',
                        desc: 'drugs.dxy.cn',
                        url: 'https://drugs.dxy.cn/'
                    },
                    {
                        icon: '📐',
                        title: '医脉通医学计算',
                        desc: 'cals.medlive.cn',
                        url: 'https://cals.medlive.cn/'
                    },
                    {
                        icon: '🌏',
                        title: 'Mstata医学统计',
                        desc: 'mstata.com/',
                        url: 'https://www.mstata.com/'
                    }
                ]
            },
            {
                id: 'calc-tools',
                icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect x="20" y="10" width="88" height="108" rx="16" fill="#5C6BC0"/><rect x="20" y="10" width="88" height="46" rx="16" fill="#fff" opacity="0.1"/><rect x="32" y="22" width="64" height="30" rx="6" fill="#B2DFDB"/><text x="64" y="45" text-anchor="middle" font-family="Arial" font-weight="900" font-size="22" fill="#004D40">AI</text><path d="M88 25l2 5h5l-4 3 2 5-5-3-5 3 2-5-4-3h5z" fill="#FFD600"/><circle cx="44" cy="72" r="7" fill="#FFAB91"/><circle cx="64" cy="72" r="7" fill="#FFAB91"/><circle cx="84" cy="72" r="7" fill="#FFE082"/><circle cx="44" cy="96" r="7" fill="#E8EAF6"/><circle cx="64" cy="96" r="7" fill="#E8EAF6"/><circle cx="84" cy="96" r="7" fill="#66BB6A"/></svg>',
                title: '在线计算器',
                url: 'https://www.geogebra.org/',
                type: 'expandable',
                desc: '在线算',
                subCards: [
                    {
                        icon: '📈',
                        title: 'Desmos图形计算器',
                        desc: 'desmos.com/calculator',
                        url: 'https://www.desmos.com/calculator?lang=zh-CN'
                    },
                    {
                        icon: '⌨️',
                        title: 'wolframalpha计算智能',
                        desc: 'wolframalpha.com',
                        url: 'https://wolframalpha.com'
                    },
                    {
                        icon: '🔢',
                        title: 'GeoGebra计算套件',
                        desc: 'geogebra.org/calculator',
                        url: 'https://www.geogebra.org/calculator'
                    }
                ]
            },
            {
                icon: '👨🏻‍🔧',
                id: 'ohthercalc-tools',
                title: '在线工具',
                url: '/toolsindex.html',
                type: 'expandable',
                desc: '在线小工具',
                subCards: [
                    {
                        icon: '🧪',
                        title: 'SIMPOP',
                        desc: '中学实验模拟',
                        url: 'https://simpop.org/'
                    },
                    {
                        icon: '🧲',
                        title: 'myphysics',
                        desc: '物理教学资料库',
                        url: 'https://myphysics-lab.com/'
                    },
                    {
                        icon: '🛠️',
                        title: '一个木函',
                        desc: '小工具集',
                        url: 'https://ol.woobx.cn/'
                    },
                    {
                        icon: '🔄',
                        title: '转换文件格式',
                        desc: '全格式转换',
                        url: 'https://www.aconvert.com/cn/'
                    }
                ]
            },
            {
                icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2FBFE"/><stop offset=".5" stop-color="#EAF8FC"/><stop offset=".5" stop-color="#D8EFF8"/><stop offset="1" stop-color="#CFEAF5"/></linearGradient><linearGradient id="laser" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1E88C8" stop-opacity=".15"/><stop offset=".5" stop-color="#6BE7FF"/><stop offset="1" stop-color="#1E88C8" stop-opacity=".15"/></linearGradient></defs><g fill="none" stroke="#1E88C8" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"><path d="M44 176V104c0-33 27-60 60-60h78"/><path d="M330 44h78c33 0 60 27 60 60v78"/><path d="M468 330v78c0 33-27 60-60 60h-78"/><path d="M182 468h-78c-33 0-60-27-60-60v-78"/></g><rect x="132" y="112" width="248" height="288" rx="44" fill="url(#bg)"/><rect x="132" y="112" width="248" height="288" rx="44" fill="none" stroke="#1E88C8" stroke-width="20"/><rect x="72" y="241" width="368" height="30" rx="15" fill="#1E88C8"/><line x1="72" y1="249" x2="440" y2="249" stroke="url(#laser)" stroke-width="8" stroke-linecap="round"/><rect x="192" y="170" width="128" height="8" rx="4" fill="#1E88C8" opacity=".18"/><rect x="192" y="334" width="128" height="8" rx="4" fill="#1E88C8" opacity=".15"/></svg>',
                id: 'card_ms3cwpc1_2duf',
                title: 'ScanDex',
                url: 'https://scandex.n29.net',
                type: 'expandable',
                desc: '扫描图片管理',
                subCards: [
                    {
                        icon: '🧰',
                        title: '本机服务入口',
                        desc: '仅本机',
                        url: 'http://127.0.0.1:8789/',
                        hidden: true
                    },
                    {
                        icon: '👀',
                        title: '本机统一搜索',
                        desc: '仅本机',
                        url: 'http://127.0.0.1:8790/',
                        hidden: true
                    },
                    {
                        icon: '📇',
                        title: 'ImgToDoc',
                        desc: 'ImgToDoc服务（仅内网）',
                        url: 'http://192.168.2.166.:8787'
                    }
                ]
            },
            {
                icon: '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" role="img" aria-label="解迹 SolvNote" viewBox="0 0 512 512"><rect width="512" height="512" rx="112" fill="#38bdf8"/><g transform="translate(256 256) scale(1.28) translate(-256 -256)"><path d="M112 132h112q32 0 32 30q0-30 32-30h112v238H292q-36 0-36 30q0-30-36-30H112Z" fill="#eff6ff"/><path d="M256 171v163" stroke="#fdba74" stroke-width="12" stroke-linecap="round"/><path d="M148 190h66m-66 42h66m-66 42h43" stroke="#0369a1" stroke-width="14" stroke-linecap="round"/><path d="m294 264 25 25 47-64" fill="none" stroke="#c2410c" stroke-width="19" stroke-linecap="round" stroke-linejoin="round"/></g><path d="m353 85 8 23 23 8-23 8-8 23-8-23-23-8 23-8Z" transform="translate(51 -62)" fill="white"/></svg>',
                id: 'card_muk7i7r1_p6p2',
                title: '解迹·SolvNote',
                url: 'https://solvnote.n29.net/',
                type: 'desc-clickable',
                descClickable: 'AI解题与学习记录',
                descUrl: 'https://solvnote.n29.net/'
            }
        ]
    },
    // ==================== 🖥️ 网络资源 ====================
    {
        builtin: true,
        key: 'onlineAIData',
        kind: 'card',
        dynamic: true,
        label: '🖥️ 网络资源',
        visible: true,
        cards: [
            {
                icon: '🧞',
                id: 'qwen',
                title: 'Qwen',
                url: 'https://chat.qwen.ai/',
                type: 'expandable',
                desc: '阿里千问等集合',
                subCards: [
                    {
                        icon: '🤿',
                        title: 'DeepSeek',
                        desc: '深度求索',
                        url: 'https://www.deepseek.com/'
                    },
                    {
                        icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#897EFF"/><stop offset="100%" stop-color="#5A42F2"/></linearGradient></defs><rect x="1" y="1" width="126" height="126" rx="28" fill="url(#g)" stroke="#FFF" stroke-width="1"/><g transform="translate(64 66) rotate(-22) scale(1.28)"><path fill="#FCFCFF" d="M-29-18L-40-37C-43-42-35-47-28-43L-12-33C-5-35 5-35 12-33L28-43C35-47 43-42 40-37L29-18C36-12 39-2 39 10C39 29 24 42 0 42C-24 42-39 29-39 10C-39-2-36-12-29-18Z"/><rect x="-16" y="-2" width="7" height="17" rx="3.5" fill="#6B58FF" transform="rotate(-12 -12 6)"/><rect x="9" y="-2" width="7" height="17" rx="3.5" fill="#6B58FF" transform="rotate(-12 13 6)"/></g></svg>',
                        title: 'WorkBuddy',
                        desc: '腾讯AI助手',
                        url: 'https://www.codebuddy.cn/home/'
                    },
                    {
                        icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect x="1" y="1" width="126" height="126" rx="28" fill="#000" stroke="#fff" stroke-width="1"/><text x="69.5" y="93" text-anchor="middle" font-family="Inter,\'SF Pro Display\',\'Helvetica Neue\',Helvetica,Arial,sans-serif" font-size="92" font-weight="500" transform="translate(-5.8 0) scale(0.92 1)" fill="#fff">K</text><circle cx="92" cy="34" r="4.2" fill="#2EA8FF"/></svg>',
                        title: 'kimi',
                        desc: 'Kimi AI',
                        url: 'https://www.kimi.com/',
                        comment: '[KIMI API 开放平台](https://platform.kimi.com/)'
                    },
                    {
                        icon: '💁‍',
                        title: '豆包',
                        desc: '字节跳动AI助手',
                        url: 'https://www.doubao.com/'
                    }
                ]
            },
            {
                id: 'poe',
                icon: '🧙‍',
                title: 'POE',
                desc: 'AI助手集合',
                url: 'https://poe.com/',
                type: 'expandable',
                subCards: [
                    {
                        icon: '✦',
                        title: 'Gemini',
                        desc: 'G家的AI',
                        url: 'https://gemini.google.com/'
                    },
                    {
                        icon: '💬',
                        title: 'ChatGPT',
                        desc: 'OpenAI聊天机器人',
                        url: 'https://chat.openai.com/'
                    },
                    {
                        icon: '🦊',
                        title: 'Grok',
                        desc: 'xAI的AI助手',
                        url: 'https://grok.com/'
                    },
                    {
                        icon: '🎆',
                        title: 'Claude',
                        desc: '擅长写代码',
                        url: 'https://www.anthropic.com/claude'
                    }
                ]
            },
            {
                id: 'mitasearch',
                icon: '🔎',
                title: '秘塔搜索',
                desc: 'AI实用工具',
                url: 'https://metaso.cn/',
                type: 'expandable',
                subCards: [
                    {
                        icon: '🔬',
                        title: '纳米搜索',
                        desc: 'AI搜索工具',
                        url: 'https://www.n.cn/'
                    },
                    {
                        icon: '✵',
                        title: 'Perplexity',
                        desc: 'AI搜索',
                        url: 'https://www.perplexity.ai/'
                    },
                    {
                        icon: '👁️‍🗨️',
                        title: 'BibiGPT',
                        desc: '音视频AI总结',
                        url: 'https://bibigpt.co/'
                    },
                    {
                        icon: '🐈',
                        title: '若愚',
                        desc: '文档翻译',
                        url: 'https://ruoyu.dingyu.me/'
                    }
                ]
            },
            {
                icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1368 1368"><path fill="#F6821F" d="M0 932c0-132 93-231 201-241-22-100 54-181 137-181 37 0 67 9 92 28 47-132 170-219 304-219 153 0 278 103 321 258-27 75-55 150-82 225-24 66-82 129-179 159H9c-5 0-9-4-9-9v-20z"/><path fill="#FDBA3D" d="M1077 589c149 0 291 109 291 267 0 29-5 56-13 81H969c-5 0-8-5-6-10l72-197c16-45 22-89 42-141z"/><path fill="#fff" d="M379 771h487c88 0 146-51 173-127l20-56c2-6 9-8 14-4 8 6 23 7 45 6-24 71-49 142-72 213-10 31 8 62 40 66l143 16c6 1 10 5 10 11s-5 10-11 10l-141 8c-39 2-73 26-88 63l-77 184c-3 7-14 5-12-3l54-236c8-35-19-69-55-69H379c-6 0-11-5-11-11v-6c0-6 5-11 11-11z" transform="translate(0 25) scale(1 .9)"/></svg>',
                id: 'cloudflare',
                title: 'Cloudflare',
                url: 'https://www.cloudflare.com/',
                type: 'simple',
                desc: 'Cloudflare'
            },
            {
                icon: '🚄',
                id: 'Railway',
                title: 'Railway',
                url: 'https://railway.com/',
                type: 'simple',
                desc: 'railway'
            },
            {
                id: 'upstash',
                icon: '🌀',
                title: 'Upstash',
                desc: 'upstash',
                url: 'https://upstash.com/',
                type: 'simple'
            },
            {
                icon: '🗺️',
                id: 'AddressGeneratorFe',
                title: 'AddressGenerator',
                url: 'https://addr.toofyer.ccwu.cc',
                type: 'simple',
                desc: '地址生成器'
            },
            {
                icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" fill="#11192a"/><g fill="none" stroke-width="49" stroke-linecap="round"><path stroke="#fff" d="M408 259A172 172 0 1 1 224 94"/><path stroke="#1fdd7a" d="M297 52A182 182 0 0 1 442 186M296 146A96 96 0 0 1 346 187"/></g><path fill="#1fdd7a" d="M180 208h68a59 73 0 0 1 0 146h-68zM218 242v79h23a27 39.5 0 0 0 0-79z"/></svg>',
                id: 'card_mwjg22og_fc32',
                title: 'DNSHE',
                url: 'https://www.dnshe.com',
                type: 'simple',
                desc: '免费域名'
            },
            {
                icon: '🏕️',
                id: 'card_mwjvunsy_837j',
                title: '江山时序',
                url: 'https://deanchen.me/jiangshan-map/',
                type: 'simple',
                desc: '中国历史地图'
            },
            {
                icon: '⌚',
                id: 'card_mxaqnddj_cgu1',
                title: '电波钟校时',
                url: 'https://timestation.fyer.us.ci/',
                type: 'simple',
                desc: '可给电波钟表对时，模拟六局电波'
            }
        ]
    },
    // ==================== 🎬 视频聚合 ====================
    {
        builtin: true,
        key: 'videoData',
        kind: 'card',
        dynamic: true,
        label: '🎬 视频聚合',
        visible: true,
        cards: [
            {
                icon: '🌗',
                id: 'lunatv',
                title: 'LunaTV-Zb',
                url: 'https://m.f66.fun/',
                type: 'expandable',
                desc: '综合影视平台',
                subCards: [
                    {
                        icon: '🧝🏽‍',
                        title: 'KatTV-V',
                        desc: 'k.f66.fun',
                        url: 'https://k.f66.fun/',
                        hidden: true
                    },
                    {
                        icon: '🌜️',
                        title: 'MoonTV²-V',
                        desc: 'm2.f66.fun',
                        url: 'https://m2.f66.fun/'
                    },
                    {
                        icon: '🌈',
                        title: 'xiaoya',
                        desc: 'xy.f66.fun',
                        url: 'https://xy.f66.fun/'
                    },
                    {
                        icon: '🔍',
                        title: 'pansou',
                        desc: '网盘搜索',
                        url: 'https://pso.992929.xyz/'
                    }
                ]
            },
            {
                icon: '🎥',
                id: 'guanying',
                title: '七五网',
                url: 'https://www.gmp4.com/',
                type: 'expandable',
                desc: '影视大全',
                subCards: [
                    {
                        icon: '🎬',
                        content: '七五网址发布',
                        url: 'https://www.qn63.com'
                    },
                    {
                        icon: '👻',
                        content: '观影网址发布(fq)',
                        url: 'https://www.挂了.com/'
                    },
                    {
                        icon: '🎭',
                        content: 'gying1(fq)',
                        url: 'https://www.xn--wcv59z.com/'
                    },
                    {
                        icon: '🎪',
                        content: 'gying2(fq)',
                        url: 'https://www.hgeme.com/'
                    }
                ]
            },
            {
                id: 'xiuluoyingshi',
                icon: '🐮',
                title: 'Moovie',
                desc: '影视聚合搜索',
                url: 'https://moovie.c2v2.com/',
                type: 'simple'
            },
            {
                id: 'maitianyingshi',
                icon: '‍🌾',
                title: '麦田影院',
                descClickable: 'mtyy.tv（网址发布）',
                descUrl: 'https://www.mtyy.tv/',
                url: 'https://mtyy5.com/',
                type: 'desc-clickable'
            },
            {
                id: 'changzhanquan',
                icon: '🎨',
                title: '厂长资源',
                desc: '影视在线观看',
                url: 'https://cz01.vip/',
                type: 'simple'
            },
            {
                icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#4682B4"/><text x="50" y="93" text-anchor="middle" font-family="Arial Narrow, Helvetica Neue, Arial, sans-serif" font-size="108" font-stretch="condensed" font-weight="700" fill="#fff" transform="scale(.78 1) translate(14 0)">dd</text></svg>',
                id: 'card_mq1d6eo1_l6xh',
                title: '低端影视',
                url: 'https://ddys.app/',
                type: 'simple',
                desc: '高清、品质'
            },
            {
                icon: '🍃',
                id: 'seedhub',
                title: 'SeedHub(下载站)',
                url: 'https://seeduck.cc/',
                type: 'desc-clickable',
                descClickable: '网址发布页',
                descUrl: 'https://seeduck.cc/zuixin-di-zhi/'
            },
            {
                icon: '🔻',
                id: 'butailing',
                title: '不太灵(下载站)',
                url: 'https://www.6bt0.com/',
                type: 'desc-clickable',
                descClickable: '网址发布页',
                descUrl: 'https://www.butailing.com/'
            },
            {
                icon: '🏰',
                id: 'dianyingtiantang',
                title: '电影天堂',
                url: 'https://www.dygod.vip/',
                type: 'simple',
                desc: '经典影视下载'
            },
            {
                icon: '🐻',
                id: 'cilixiong',
                title: '磁力熊',
                url: 'https://www.cilixiong.org/',
                type: 'desc-clickable',
                descClickable: 'cilixiong.cc（备用）',
                descUrl: 'https://www.cilixiong.cc/',
                comment: 'F'
            },
            {
                icon: '🎬',
                id: '4kyingshi',
                title: '4K影视',
                url: 'https://www.4kvm.tv/',
                type: 'desc-clickable',
                descClickable: '网址发布页',
                descUrl: 'https://4kvm.site/',
                comment: 'F'
            },
            {
                icon: '🍚',
                id: 'fantaiying',
                title: '饭太硬(导航)',
                url: 'https://tvboxconf.clbug.com/',
                type: 'desc-clickable',
                descClickable: '备用网址',
                descUrl: 'https://tvboxconf.clbug.com/',
                comment: 'F'
            }
        ]
    },
    // ==================== 📨 联系方式 ====================
    {
        builtin: true,
        key: 'emailData',
        kind: 'email',
        dynamic: false,
        label: '📨 联系方式',
        visible: true,
        cards: [
            {
                icon: '✉️',
                title: '邮箱1',
                address: 'aabb(AT)cc.cc',
                url: 'http://aabb.cc.cc',
                mailto: 'http://aabb.cc.cc'
            },
            {
                icon: '📪',
                title: '邮箱2',
                address: 'aaabbb(AT)cc.cc',
                url: 'http://aaabbb.cc.cc',
                mailto: 'http://aaabbb.cc.cc'
            },
            {
                icon: '📬',
                title: '邮箱3',
                address: 'abab(AT)cc.cc',
                url: 'http://abab.cc.cc',
                mailto: 'http://abab.cc.cc'
            },
            {
                icon: '🛠️',
                title: 'SmartTools',
                address: 'n(AT)n29.net',
                url: 'https://mrr.cc/t',
                mailto: 'https://mrr.cc/t'
            },
            {
                icon: '🌥️',
                title: 'ZoneDesk View',
                address: 'ZoneDesk View',
                url: 'https://zdv.fyer.us.ci/',
                mailto: 'https://zdv.fyer.us.ci/'
            }
        ]
    },
    // ==================== 📨 其他联系方式 ====================
    {
        builtin: true,
        key: 'contactData',
        kind: 'contact',
        dynamic: false,
        label: '📨 其他联系方式',
        visible: true,
        cards: [
            {
                icon: '🐙',
                title: 'GitHub',
                desc: 'Repositories@GitHub.com',
                url: 'https://github.com/yumumao?tab=repositories',
                descUrl: 'https://github.com/yumumao?tab=repositories'
            }
        ]
    },

    // ==================== 自定义大类（可在配置后台增删改） ====================
    // ----- 💟私人项目 -----
    {
        builtin: false,
        key: 'custom_moyq5cad_ezc0r',
        kind: 'card',
        dynamic: true,
        label: '💟私人项目',
        visible: true,
        encrypted: true,
        enc: {
            v: 1,
            alg: 'AES-GCM-256/PBKDF2-SHA256',
            iter: 300000,
            salt: 'ywkMjhx3MTCm1icGTlhTKA==',
            iv: 'yrtzFBtcmw4vJxh2',
            data: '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'
        },
        cards: []
    }
];
