export const dev_host = 'https://app.fsssykj.com' // 开发环境域名
export const mock_host = 'http://mock.zhongbenruanjian.com' // MOCK环境域名
export const product_host = 'https://app.fsssykj.com' // 生产环境域名
export const WEBSOCKET = 'wss://zbphp.zhongbenzx.com/socket/'
export const PAAS_URL = 'https://yufabu.saizhuge.net' // paas域名
export const IS_DEV = 0 // 0:生产环境 1:开发环境 2:mock环境 3:paas环境
export const PAGE_SIZE = 15 // 分页配置 每页条数
export const SERVER_TYPE = 0 // 服务端类型 0:赛诸葛  1  mock  2:其他
export const API_VERSION = 'm15973' //APP接口版本号 正常是V1 使用paas  m加企业ID
export const INTERFACE_PREFIX = 'api' //接口前缀
let _host = '' // 自定义请求地址
if (!_host) {
  switch (IS_DEV) {
    case 0:
      _host = product_host
      break
    case 1:
      _host = dev_host
      break
    case 2:
      _host = mock_host
      break
    case 3:
      _host = PAAS_URL
      break
    default:
      break
  }
}

export const host = _host // 项目中接口地址host
export const SHAREURL = host + '/h5/#/' // 分享的H5地址
export const SERIAL = '' // 项目序列号(千万千万千万不要修改!!!!)
export const DIY_TABBAR = false // 是否开启自定义tabbar
export const cartNumIndex = 2
export const cartNumEdit = ""
export const BASE_URL = `${host}` // 基础路径
export const UPLOAD_IMAGE_URL = `${host}/api/${API_VERSION}/5d5fa8984f0c2`; // 图片上传接口路径 UploadImage方法依赖此配置
// export const UPLOAD_VIDEO_URL = `${host}/api/${API_VERSION}/5fc615f7da92b`; // 视频上传上传接口路径
export const UPLOAD_YU_URL = `${host}/api/${API_VERSION}/5d5fa8984f0c2`; // 视频上传上传接口路径
export const API_BASE_URL = `${host}${INTERFACE_PREFIX ? '/' + INTERFACE_PREFIX : ''}` // 接口请求基础路径
export const BASE_STATIC_URL = `${host}/mini/static/`; // 静态资源目录
export const RESOURCES_PATH = "" // 静态资源目录前缀
export const STATIC_URL = `https://app.fsssykj.com/mini/images/` // 静态资源目录
export const IMG_BASE_URL = `${host}/upload/` // 图片基础路径 公共filters assembleImgSrc依赖此配置
export const HOME_PAGE_URL = ["/pages/tabBar/homepage/homepage"] // 配置首页路由 主要用于跳转首页
export const tokenName = 'user-token' // token名称
export const isGoogleMap = false
export const GOOGLE_MAPS_WEB_KEY = ""
export const GOOGLE_MAPS_WEB_MAPID = ""
// tabBar配置
export const tabbarConfig = {"roleTabBarShow":[[{"index":0,"ident":"首页"},{"index":1,"ident":"消息"},{"index":2,"ident":"订单"},{"index":3,"ident":"我的"}]],"listNum":4}
export const DIY_TABBAR_CONFIG = {"color":"#333333","selectedColor":"#1B8BFA","backgroundColor":"#ffffff","list":[{"pagePath":"/pages/tabBar/homepage/homepage","iconPath":"tab_diy0.png","selectedIconPath":"tab_diy0_active.png","visible":[0],"text":"首页","messageEdit":"homepage"},{"text":"消息","pagePath":"/pages/tabBar/myNews/myNews","visible":[0],"iconPath":"tab_diy1.png","selectedIconPath":"tab_diy1_active.png","messageEdit":"myNews"},{"text":"订单","pagePath":"/pages/tabBar/myOrder/myOrder","visible":[0],"iconPath":"tab_diy2.png","selectedIconPath":"tab_diy2_active.png","messageEdit":"myOrder"},{"text":"我的","pagePath":"/pages/tabBar/mine/mine","visible":[0],"iconPath":"tab_diy3.png","selectedIconPath":"tab_diy3_active.png","messageEdit":"mine"}]}
export const TAB_BAR_MESSAGE = DIY_TABBAR_CONFIG?.list?.reduce((acc, item) => {
  if (!item.isBtn) {
    acc[item.messageEdit] = 0
  }
  return acc
}, {})
// 主题色配置
export const themeColorConfig = [{"colorConfig":["rgba(51, 51, 51, 1)","rgba(153, 153, 153, 1)","rgba(191, 191, 191, 1)","#ffffff","rgba(47, 152, 254, 1)","rgba(250, 32, 51, 1)",null,null,null,null],"bgColorConfig":["#F8F8F8","#FFFFFF","#F8F8F8","rgba(47, 152, 254, 1)","","","","","",""],"bdColorConfig":["rgba(237, 237, 237, 1)","rgba(248, 248, 248, 1)","rgba(47, 152, 254, 1)",null,null,null,null,null,null,null],"iconColorConfig":["rgba(47, 152, 254, 1)","rgba(51, 51, 51, 1)","rgba(153, 153, 153, 1)","rgba(191, 191, 191, 1)","rgba(255, 255, 255, 1)","","","","",""],"btnColorConfig":["rgba(47, 152, 254, 1)","#fff","rgba(47, 152, 254, 0.5)","#F8F8F8","#FD762E","","","","",""]}]
let loginPageUrl = '/pages/dlzc/wechatLogin/wechatLogin'
// #ifdef MP-WEIXIN
let wxLoginPageUrl = ''
if (wxLoginPageUrl) {
  loginPageUrl = wxLoginPageUrl
}
// #endif
// #ifdef H5
let H5LoginPageUrl = ''
if (H5LoginPageUrl) {
  loginPageUrl = H5LoginPageUrl
}
// #endif
export const LOGIN_PAGE_URL = loginPageUrl // 登录页面路由 request.js 依赖此配置 主要用于登录失效跳转
export const LANGUAGES = [{ name: '中文 (简体)', value: 'zh-Hans'}] //语言包配置
export const PROJECT_ID = "8999" //项目id
export const benbenStorage = {
  setStorageSync: (key, value) => {
    uni.setStorageSync(`${key}_${PROJECT_ID}`, value)
  },
  setStorage: (data) => {
    data.key = `${data.key}_${PROJECT_ID}`
    uni.setStorage(data)
  },
  getStorageSync: (key) => {
    return uni.getStorageSync(`${key}_${PROJECT_ID}`)
  },
  getStorage: (data) => {
    data.key = `${data.key}_${PROJECT_ID}`
    uni.getStorage(data)
  },
  removeStorageSync: (key) => {
    uni.removeStorageSync(`${key}_${PROJECT_ID}`)
  },
  removeStorage: (data) => {
    data.key = `${data.key}_${PROJECT_ID}`
    uni.removeStorage(data)
  },
}
let locale = uni.getLocale()
export const LOCALE = LANGUAGES.find((item) => item.value == locale) //语言包配置
let _platform = uni.getSystemInfoSync().platform
// #ifdef APP-PLUS
_platform = _platform === 'android' ? 'Android' : 'IOS'
// #endif
// #ifdef H5
_platform = 'Web'
// #endif
// #ifdef MP-WEIXIN
_platform = 'Wechat'
// #endif
// #ifdef MP-ALIPAY
_platform = 'Alipay'
// #endif
// #ifdef MP-BAIDU
_platform = 'Baidu'
// #endif
// #ifdef MP-TOUTIAO
_platform = 'ByteBounce'
// #endif
// #ifdef MP-360
_platform = '360'
// #endif
// #ifdef QUICKAPP-WEBVIEW
_platform = 'FastApp'
// #endif
export const ACCEPT_PLATFORM = _platform //所属平台
export const SYSTEM_CONFIG = {
  // 系统配置
  logo: '/static/logo.png',
  appName: '文顺陪玩公众号',
  appVersion: '1.0.0',
  platform: _platform,
}
export const needProductUrl = []
const needPageUrl = ["/pages/tabBar/myNews/myNews","/pages/zfmk/offerPay/offerPay"]
const defNeedLoginPage = [
  '/pages/user/address/address-list/index',
  '/pages/user/address/address-add/index',
  '/pages/index/setting/change-pay-password/index',
  '/pages/index/setting/modify-pay-password/index',
  '/pages/index/setting/change-password/index',
  '/pages/service-mssage/message/message-list/index',
  '/pages/user/user/info/index',
  '/pages/user/user/avatar-cropping/index',
  '/pages/index/setting/setting/index',
  '/pages/index/setting/feedback/index',
  '/pages/index/setting/my-feedback/index',
  '/pages/index/setting/verify-oldphone/index',
  '/pages/index/setting/change-newphone/index',
  '/pages/user/wallet/my-wallet/index',
  '/pages/user/wallet/consumer-detail/index',
  '/pages/user/wallet/recharge/index',
  '/pages/user/wallet/recharge-log/index',
  '/pages/user/wallet/withdraw/index',
  '/pages/user/wallet/withdraw-success/index',
  '/pages/user/wallet/account-bind/index',
  '/pages/user/wallet/alipay-bind/index',
  '/pages/user/wallet/wechat-bind/index',
  '/pages/user/user/my-favorites/index',
  '/pages/user/user/my-footprint/index',
  '/pages/order/afterorder/afterorder-apply/index',
  '/pages/order/afterorder/afterorder-status-list/index',
  '/pages/order/afterorder/afterorder-detail/index',
  '/pages/order/afterorder/afterorder-sendback/index',
  '/pages/order/order-process/confirm-order/index',
  '/pages/order/order-process/pay-order/index',
  '/pages/order/order-process/pay-success/index',
  '/pages/order/order-process/choos_coupon/index',
  '/pages/order/order-list/all-order/index',
  '/pages/order/orderdetail/order-detail/index',
  '/pages/order/orderdetail/express-delivery/index',
  '/pages/order/evaluation/order-evaluation/index',
  '/pages/news/article/article-favoriters/index',
  '/pages/goods/ask-answer/my-ask-answer/index',
  '/pages/service-message/message/message-type/index',
  '/pages/user/coupon/my-coupon/index',
  '/pages/integral/myintegral/my-integral/index',
  '/pages/distribution/distribution/my-distribution/index',
  '/pages/service-message/service/service-detail/index',
  '/pages/user/invite/user-invite/index',
  '/pages/index/setting/modify-password-verify-phone/index',
  '/pages/index/setting/modify-password/index',
]
let needLoginPage = defNeedLoginPage
if (Array.isArray(needPageUrl)) {
  needLoginPage = defNeedLoginPage.concat(needPageUrl)
}

export const needLoginPages = needLoginPage
