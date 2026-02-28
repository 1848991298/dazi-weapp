<template>
	<view :style="themeColor">
		<fu-loading v-if="isShowLoading"></fu-loading>
		<view class="page" v-else :style="{background: 'url('+STATIC_URL+'420.png) no-repeat, #fff',backgroundSize: '100% auto'}">
			<!-- <view
				class="flex flex-wrap align-center justify-center benben-position-layout flex passwordLogin1682327457_flex_0"
				:style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">

			</view>
			<view :style="{height: (88+StatusBarRpx)+'rpx'}"></view> -->
			<!---logoflex布局开始-->
			<view
				class="flex flex-direction flex-wrap align-center justify-center benben-flex-layout passwordLogin1682327457_flex_1">
				<image class='passwordLogin1682327457_fd1_0' mode="aspectFit" src='@/static/logo.png'></image>
				<text class='passwordLogin1682327457_fd1_1'>GF陪玩</text>
			</view>

			<!---logoflex布局结束-->
			<!---flex布局flex布局开始-->
			<view class="flex flex-direction flex-wrap align-stretch benben-flex-layout">
				<!-- <text class='passwordLogin1682327457_fd2_0'>申请获取以下权限</text>
				<text class='passwordLogin1682327457_fd2_1'>获取你的公开信息（昵称、头像、地区等）</text> -->

				<button class='flex flex-wrap align-center justify-center passwordLogin1682327457_fd2_2'
					@click="getCode"><text class='passwordLogin1682327457_fd2_2_c0'>微信一键登录</text>
				</button>
				<!-- <view class='flex flex-wrap align-center justify-center passwordLogin1682327457_fd2_2'
					@tap.stop="phoneLogin()" style="margin-top: 20rpx;border: 1rpx solid #333;background: #fff;">
					<text class='passwordLogin1682327457_fd2_2_c0'>其他手机号登录</text>
				</view> -->
			</view>

			<!---flex布局flex布局结束-->
			<view
				class="flex flex-wrap align-center justify-center benben-position-layout flex passwordLogin1682327457_flex_3">
				<benben-flex-switch-new class-name='flex flex passwordLogin1682327457_fd3_0' v-model="is_tick"
					:disabled='false'>
					<template v-slot:checked>

						<view class='flex flex position-relative align-center'>
							<image class='passwordLogin1682327457_checkfd3_0_c0_c0' mode="aspectFit"
								:src='STATIC_URL+"37.png"'></image>
						</view>

					</template>
					<template v-slot:unchecked>

						<view class='flex flex position-relative justify-end align-center'>
							<image class='passwordLogin1682327457_noCheckfd3_0_c1_c0' mode="aspectFit"
								:src='STATIC_URL+"66.png"'></image>
						</view>

					</template>
				</benben-flex-switch-new>
				<text class='passwordLogin1682327457_fd3_1'>{{$t('已阅读并同意')}}</text>
				<text class='passwordLogin1682327457_fd3_1' @click="goLook(1)">《用户注册协议》</text>
				<text class='passwordLogin1682327457_fd3_1'>{{$t('与')}}</text>
				<text class='passwordLogin1682327457_fd3_1' @click="goLook(2)">《隐私政策》</text>

			</view>
			<view :style="{height: '88rpx'}"></view>


		</view>
	</view>
</template>
<script>
	import {
		validate
	} from '@/common/utils/validate.js'
	import {
		BASE_URL,
		STATIC_URL
	} from "@/common/config.js";
	export default {
		components: {},


		data() {
			return {
				"is_tick": false,
				BASE_URL: BASE_URL,
				code: "手机号一键登录",
				type: 1, //判断是哪个页面进来的
				isShowLoading: true,
        dataList: [],
			};
		},
		computed: {
			themeColor() {
				return this.$store.getters.themeColor
			},

		},
		watch: {},
		onLoad(options) {
			if (options.type) {
				this.type = options.type
			}
			let wx_code = this.getUrlParam("code");
			console.log(wx_code, 'wwwww')
			// this.code = wx_code
			if (wx_code) {
				this.isShowLoading = true
				console.log(wx_code, 'wwwww2')
				// this.code = "123"
				//获取code的地址。获取成功重定向后地址栏中将会带有code，判断没有code的话，就跳转到微信官方链接上获取，获取成功后会再重定向回来，注意url是需要使用encodeURIComponent处理一下编码的
				this.getOpenId(wx_code);
			} else {
				this.isShowLoading = false
			}
		},
		onUnload() {

		},
		onReady() {

		},
		onShow() {

		},
		onHide() {

		},
		onResize() {

		},
		onPullDownRefresh() {

		},
		onReachBottom(e) {

		},
		onPageScroll(e) {

		},
		methods: {
			// 查看协议
			goLook(type) {
				uni.navigateTo({
					url: '/pages/dlzc/agreements/agreements?type=' + type
				})
			},
			// 手机号验证码登录
			phoneLogin() {
				uni.navigateTo({
					url: '/pages/dlzc/verificationLogin/verificationLogin?type=' + this.type
				})
			},
			getCode() {
				if (!this.is_tick) return this.$message.info('请勾选用户协议');
				let appid = "wx56f0a517b74a43bd"; //个人开发者appid
				let url = BASE_URL + '/h5/#/pages/dlzc/wechatLogin/wechatLogin?type=' + this.type;
				let redirect = encodeURIComponent(url); //重定向回来的地址
				let wx_code = this.getUrlParam("code"); // 截取url中的code
				console.log('wx_code', wx_code);
				//判断有没有code
				if (!wx_code) {
					//获取code的地址。获取成功重定向后地址栏中将会带有code，判断没有code的话，就跳转到微信官方链接上获取，获取成功后会再重定向回来，注意url是需要使用encodeURIComponent处理一下编码的
					window.location.href =
						`https://open.weixin.qq.com/connect/oauth2/authorize?appid=${appid}&redirect_uri=${redirect}&response_type=code&scope=snsapi_userinfo&state=123#wechat_redirect`;
				} else {
					// 获取到了code
					console.log(wx_code, 'wx_code');

					this.getOpenId(wx_code); //把code传给后台获取用户信息
				}
			},
			getUrlParam: function(name) {
				var reg = new RegExp("(^|&)" + name + "=([^&]*)(&|$)");

				var r = window.location.search.substr(1).match(reg);
				if (r != null) return unescape(r[2]);
				return null;
			},
			getOpenId(code) {
				console.log(code, "openid222");
				//这里调用后端给的接口吧code传过去就好了
				let that = this
				that.$api.post(global.apiUrls.post68b9555783157, {
					code: code,
          // extend_info: JSON.stringify({
          //   code: res.code,
          // }),
          // third_type: 'wx_miniapp',
				}).then((res) => {
					let dataList = res.data.data;
          this.dataList = dataList
					if (res.data.code == '1') {
						that.$store.commit('saveToken', dataList.userinfo.user_token);
						that.$store.commit('updateUserInfo', dataList.userinfo);
            that.getChatLogin()

					} else if (res.data.code == '-999') {
            console.log(111111111111);
						let info = {
							unionid: dataList.unionid,
							openid: dataList.openId,
							gender: 0,
							nickname: dataList.nickName,
							avatar: dataList.avatarUrl,
							// code: dataList.code
						}
						uni.setStorageSync('Wxinfo_tmp', JSON
							.stringify(info));
						that.$urouter.navigateTo(
							'/pages/dlzc/phoneNumber/phoneNumber?type=2');
						// uni.redirectTo({
						// 	url: `/pages/dlzc/phoneNumber/phoneNumber?avatarUrl=${dataList.avatarUrl}&nickName=${dataList.nickName}&openId=${dataList.openId}&type=2`
						// })
					}
				});
			},
      getChatLogin(){
        this.$api
          .post(global.apiUrls.getFirstLogin, {
            uid: this.dataList.userinfo.chat_uid,
            user_key: this.dataList.userinfo.chat_user_key
          })
          .then(res => {
            console.log(res);
            this.$store.commit('updateUserInfo', {
              ...res.data.data.user_info,
              user_id: this.dataList.userinfo.id
            });
            this.$store.commit('updateWS', res.data.data);
            // 拉取通讯录
            this.$store.dispatch('setMyFriendsLsit', res.data.data);
            // 拉去会话列表
            this.$store.dispatch('setMySessionLsit', res.data.data);
            uni.reLaunch({
            	url: '/pages/tabBar/homepage/homepage'
            })
          });
      }


		}
	};
</script>
<style lang="scss" scoped>
	.page {
		width: 100vw;
		overflow-x: hidden;
		min-height: calc(100vh - var(--window-bottom));
		background: #fff;
		background-size: 100% auto;
	}

	.passwordLogin1682327457_flex_0 {
		background: #fff;
		width: 750rpx;
		height: 88rpx;
		overflow: hidden;
		z-index: 10;
		top: 0rpx;
		background-size: 100% auto !important;
	}

	.passwordLogin1682327457_flex_1 {
		padding: 172rpx 0rpx 125rpx 0rpx;
	}

	.passwordLogin1682327457_fd1_1 {
		color: #333333;
		font-size: 36rpx;
		font-weight: 700;
		line-height: 50rpx;
	}

	.passwordLogin1682327457_fd1_0 {
		width: 180rpx;
		height: 180rpx;
		border-radius: 24rpx;
		margin: 0rpx 0rpx 36rpx 0rpx;
	}

	.passwordLogin1682327457_fd2_2_c0 {
		color: #FFFFFF;
		font-size: 32rpx;
		font-weight: 500;
		line-height: 45rpx;
	}

	.passwordLogin1682327457_fd2_2 {
		background: #1B8BFA;
		border-radius: 48rpx;
		width: 674rpx;
		height: 96rpx;
		margin: 0rpx 38rpx 0rpx 38rpx;
	}

	.passwordLogin1682327457_fd2_1 {
		color: #666666;
		font-size: 24rpx;
		font-weight: 500;
		line-height: 33rpx;
		margin: 0rpx 50rpx 100rpx 50rpx;
	}

	.passwordLogin1682327457_fd2_0 {
		color: #333333;
		font-size: 28rpx;
		font-weight: 700;
		line-height: 40rpx;
		margin: 0rpx 50rpx 20rpx 50rpx;
	}

	.passwordLogin1682327457_flex_3 {
		background: #fff;
		width: 750rpx;
		height: 88rpx;
		overflow: hidden;
		z-index: 10;
		bottom: calc(56rpx + var(--window-bottom));
		background-size: 100% auto !important;
	}

	.passwordLogin1682327457_fd3_1 {
		font-size: 24rpx;
		font-weight: 400;
		color: #181818;
	}

	.passwordLogin1682327457_noCheckfd3_0_c1_c0 {
		border-radius: 12rpx 12rpx 12rpx 12rpx;
		width: 32rpx;
		height: 32rpx;
		margin: 6rpx 0rpx 0rpx 0rpx;
	}

	.passwordLogin1682327457_checkfd3_0_c0_c0 {
		width: 32rpx;
		height: 32rpx;
		border-radius: 12rpx 12rpx 12rpx 12rpx;
		margin: 6rpx 0rpx 0rpx 0rpx;
	}

	::v-deep .passwordLogin1682327457_fd3_0 {
		margin: 0rpx 16rpx 0rpx 0rpx;
	}
</style>
