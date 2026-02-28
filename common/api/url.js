import {
  API_VERSION,
  PAAS_URL
} from '@/common/config.js';
const publicApi = {
  postRecommentGoods: `/${API_VERSION}/5fd9a32379116`, //智能推荐
  numberOfShoppingCart: ``,//获取购物车数量
  publicUpdateAPP: `/${API_VERSION}/6423fb49bc82c`, // 静默更新
  queryAutograph: `/v1/6454d9663e508`, // 获取oss配置接口
	getAreaData: `/v1/6789c02f24420`, // 获取地址信息列表
  UPLOAD_IMAGE_URL: `/${API_VERSION}/5d5fa8984f0c2`, // 本地图片上传接口
  // UPLOAD_FILE_URL: `/${API_VERSION}/5d5fa8984f0c2`, // 文件上传接口
  GetVerifyCode: `/${API_VERSION}/5b5bdc44796e8`, // 发送验证码
  getVerifyCodeNew: `/${API_VERSION}/666a45d4d6bb4`, //新版验证码
  beforeGetVerifyCodeNew: `/${API_VERSION}/6668f5d1d434e`, // 新版验证码前置接口
  post684b85480bab6:`/${API_VERSION}/684b85480bab6`, //查询项目分类
post682ade0685c93:`/${API_VERSION}/682ade0685c93`, //查询服务项目列表
post64241ca6cf066:`/${API_VERSION}/64241ca6cf066`, //系统消息-获取未读消息角标
post641e624160dd0:`/${API_VERSION}/641e624160dd0`, //运营管理-获取轮播图
post682c450403a1e:`/${API_VERSION}/682c450403a1e`, //查询达人列表
post5c78c4772da97:`/${API_VERSION}/5c78c4772da97`, //个人中心-获取会员详细信息
post649a96d7625ae:`/${API_VERSION}/649a96d7625ae`, //系统消息-DIY获取最新消息
post649aa4a3eba00:`/${API_VERSION}/649aa4a3eba00`, //系统消息-DIY获取聊天记录
post64897f6fd5486:`/${API_VERSION}/64897f6fd5486`, //客服-获取聊天连接
post64156a0fd7451:`/${API_VERSION}/64156a0fd7451`, //积分商城-兑换规则
post68340e57870df:`/${API_VERSION}/68340e57870df`, //用户端服务订单列表
post68512be5a081e:`/${API_VERSION}/68512be5a081e`, //查询用户自己发布的定制订单
post68343d6891cd7:`/${API_VERSION}/68343d6891cd7`, //服务订单--确认完成
post685377d38fc6f:`/${API_VERSION}/685377d38fc6f`, //删除订单
post685376e686b27:`/${API_VERSION}/685376e686b27`, //取消订单
post6854cf33af5ee:`/${API_VERSION}/6854cf33af5ee`, //定制单--开始服务
post6854cf7bedbdf:`/${API_VERSION}/6854cf7bedbdf`, //操作定制单--完成服务
post6854d426afe5e:`/${API_VERSION}/6854d426afe5e`, //定制单--删除订单
post641568f1b6f87:`/${API_VERSION}/641568f1b6f87`, //系统文章--获取系统单页内容
post682c452064f97:`/${API_VERSION}/682c452064f97`, //查询达人详情
post5c78dca45ebc1:`/${API_VERSION}/5c78dca45ebc1`, //登录注册-验证码登录
post5cb54af125f1c:`/${API_VERSION}/5cb54af125f1c`, //设置中心-修改用户资料
post684263eace81c:`/${API_VERSION}/684263eace81c`, //获取随机昵称
post641576c24de11:`/${API_VERSION}/641576c24de11`, //系统文章-获取公告详情
post6424280846288:`/${API_VERSION}/6424280846288`, //系统消息-获取指定类型的消息列表
post6415752f56d0f:`/${API_VERSION}/6415752f56d0f`, //系统文章-获取平台公告列表
post68525afbe32bc:`/${API_VERSION}/68525afbe32bc`, //编辑达人信息
post68340eeb0e24d:`/${API_VERSION}/68340eeb0e24d`, //查询服务订单详情
post636d04052bb00:`/${API_VERSION}/636d04052bb00`, //钱包-钱包主页
post685375055b84a:`/${API_VERSION}/685375055b84a`, //操作打赏列表
post6853832cb7e44:`/${API_VERSION}/6853832cb7e44`, //查询满意度
post68538368f39d5:`/${API_VERSION}/68538368f39d5`, //查询技术水平
post685383a258221:`/${API_VERSION}/685383a258221`, //查询其他评语
post683417d6d5354:`/${API_VERSION}/683417d6d5354`, //发布订单评价
post636f522d2dbe9:`/${API_VERSION}/636f522d2dbe9`, //钱包-获取充值规则
post636f632a12277:`/${API_VERSION}/636f632a12277`, //钱包-生成充值订单
post645cc07566415:`/${API_VERSION}/645cc07566415`, //订单-获取微信支付参数
post636e3e94b5605:`/${API_VERSION}/636e3e94b5605`, //钱包-冻结金额
post636e4ff0626ef:`/${API_VERSION}/636e4ff0626ef`, //钱包-提现
post636f481b67084:`/${API_VERSION}/636f481b67084`, //钱包-提现明细
post636dfee37deef:`/${API_VERSION}/636dfee37deef`, //钱包-余额明细
post636cc0cc8d6cc:`/${API_VERSION}/636cc0cc8d6cc`, //钱包-设置提现账户
post636cbb376d5d8:`/${API_VERSION}/636cbb376d5d8`, //钱包-查询提现账户
post5f6db4db8abcf:`/${API_VERSION}/5f6db4db8abcf`, //基础功能-校验验证码
post62fc4f70a9d44:`/${API_VERSION}/62fc4f70a9d44`, //提现管理-查询提现方式管理
post641ea9f00a6ae:`/${API_VERSION}/641ea9f00a6ae`, //订单-余额支付
post5f64a4d364b44:`/${API_VERSION}/5f64a4d364b44`, //订单支付-检测支付密码
post64215178a23ec:`/${API_VERSION}/64215178a23ec`, //获取订单支付信息(2023-0327)
post685612df4afb6:`/${API_VERSION}/685612df4afb6`, //查询陪玩师等级详情
post6444eb51a4236:`/${API_VERSION}/6444eb51a4236`, //种草-用户-关注/取消关注(2023-0423)
post6445027600ad7:`/${API_VERSION}/6445027600ad7`, //种草-用户-拉黑/取消拉黑(2023-0423)
post637c7e1d7d61e:`/${API_VERSION}/637c7e1d7d61e`, //实名认证-审核情况
post68521ba771db9:`/${API_VERSION}/68521ba771db9`, //下单时获取达人的服务项目详情
post64534cbb2c352:`/${API_VERSION}/64534cbb2c352`, //系统配置-获取系统配置参数
post68340cd931574:`/${API_VERSION}/68340cd931574`, //操作服务订单列表
post6852329b9f703:`/${API_VERSION}/6852329b9f703`, //达人入驻申请
post6444de229913b:`/${API_VERSION}/6444de229913b`, //种草-获取举报类型(2023-0423)
post6444e1a11c124:`/${API_VERSION}/6444e1a11c124`, //种草-提交举报(2023-0423)
post684286d6245e9:`/${API_VERSION}/684286d6245e9`, //查询关联项目
post684287d7a7486:`/${API_VERSION}/684287d7a7486`, //编辑关联项目
post6842846de3c86:`/${API_VERSION}/6842846de3c86`, //操作关联项目
post68340eb0b098d:`/${API_VERSION}/68340eb0b098d`, //陪玩师服务订单列表
post68512ff0e99ae:`/${API_VERSION}/68512ff0e99ae`, //达人定制单列表
post683432700d3c0:`/${API_VERSION}/683432700d3c0`, //陪玩师接单/拒单按钮
post68343cfdb994f:`/${API_VERSION}/68343cfdb994f`, //服务订单--开始服务
post685531068a4ac:`/${API_VERSION}/685531068a4ac`, //取消定制报名
post64424fe115688:`/${API_VERSION}/64424fe115688`, //查询支付方式
post62c92b9d5ada3:`/${API_VERSION}/62c92b9d5ada3`, //订单-订单详情
post6415509c196eb:`/${API_VERSION}/6415509c196eb`, //积分商城-积分订单详情
post5f69e0271835d:`/${API_VERSION}/5f69e0271835d`, //设置中心-首次设置支付密码
post5f69dfd20a8c5:`/${API_VERSION}/5f69dfd20a8c5`, //设置中心-修改支付密码
post637c4deb97aa9:`/${API_VERSION}/637c4deb97aa9`, //注销账号-注销详情
post637c4d70d3aa8:`/${API_VERSION}/637c4d70d3aa8`, //注销账号-发起注销
post637c458b131e3:`/${API_VERSION}/637c458b131e3`, //注销账号-注销账号原因
post6414719bdc956:`/${API_VERSION}/6414719bdc956`, //用户管理-意见反馈类型
post6414724b96f3f:`/${API_VERSION}/6414724b96f3f`, //用户管理-意见反馈提交
post641472eb35317:`/${API_VERSION}/641472eb35317`, //用户管理-意见反馈记录
post667a2a65e581e:`/${API_VERSION}/667a2a65e581e`, //全部城市
post6940d2618ad59:`/${API_VERSION}/6940d2618ad59`, //收藏
post6944aa3b5a67f:`/${API_VERSION}/6944aa3b5a67f`, //收藏列表
post6852354ca9abf:`/${API_VERSION}/6852354ca9abf`, //达人入驻申请信息
post6944e3f195cf2:`/${API_VERSION}/6944e3f195cf2`, //添加服务项目
post682be4d582106:`/${API_VERSION}/682be4d582106`, //兴趣爱好
post683417fe07c94:`/${API_VERSION}/683417fe07c94`, //评价列表
post6856713518dc8:`/${API_VERSION}/6856713518dc8`, //达人分销今日订单
post6424235abdc3c:`/${API_VERSION}/6424235abdc3c`, //订单消息
post68b9555783157:`/${API_VERSION}/68b9555783157`, //公众号登录
post5d7757d28d076:`/${API_VERSION}/5d7757d28d076`, //绑定手机号
post64cdb895b79ba:`/${API_VERSION}/64cdb895b79ba`, //证照信息
post6965d868de79e:`/${API_VERSION}/6965d868de79e`, //获取分享信息
post6445e6e941710:`/${API_VERSION}/6445e6e941710`, //关注粉丝列表


 getFirstLogin: `/${API_VERSION}/632c15f4af88d`, // 获取聊天登录密钥
  getMyFriends: `/${API_VERSION}/632ecef52adf0`, // 获取通讯录好友
  getSessionList: `/${API_VERSION}/632c33a950839`, // 获取会话列表
  getMessageStopConfig: `/${API_VERSION}/639fd628260cd`, //获取免打扰设置
  getSysNum: `/${API_VERSION}/63363cc3111c0`, // 通知消息数量
  setMessageHasRead: `/${API_VERSION}/632d05eacfecd`, // 设置消息已读
  getHistoryList: `/${API_VERSION}/632c3f2099ffd`, // 获取历史聊天记录
  getConfigC: `/${API_VERSION}/635bb865b40b7`, // 初始化配置参数
  topSessionList: `/${API_VERSION}/632d07b0f4065`, // 置顶/取消置顶
  delSessionList: `/${API_VERSION}/632d04dfcac02`, // 删除会话列表
  post5d7660a421e69: `/${API_VERSION}/5d7660a421e69`, // 第三方登录

}
const pageFiles = require.context('../../pages/', true, /\api.js$/);
const pageApis = pageFiles.keys().reduce((modules, modulePath) => {
  const value = pageFiles(modulePath);
  if ((typeof value == 'object') && value.default) Object.assign(modules, value.default);
  return modules;
}, publicApi);
const modulesFiles = require.context('../../components/', true, /\api.js$/);
const modules = modulesFiles.keys().reduce((modules, modulePath) => {
  const value = modulesFiles(modulePath);
  if ((typeof value == 'object') && value.default) Object.assign(modules, value.default);
  return modules;
}, pageApis);
export default new Proxy(modules, {
  get: (target, prop) => target[prop] ?? `/${API_VERSION}/${prop.replace(/^(get|post)/, '')}`
});
