<template>
	<view :style="themeColor">
		<view class="page">
			<!-- <view class="flex flex-wrap align-center justify-between benben-position-layout flex phoneNumber_flex_0"
				:style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
				<view class='flex flex-wrap align-center phoneNumber_fd0_0' @tap.stop="handleJumpDiy" data-type="back"
					data-url="1">
					<text class='fu-iconfont2  verificationCodeLogin_fd0_0_c0_c0_hief'>&#xE794;</text>
				</view>
				<view class='flex flex-wrap align-center phoneNumber_fd0_0'>
				</view>

			</view> -->
			<view :style="{height: (88+StatusBarRpx)+'rpx'}"></view>
			<!---flex布局flex布局开始-->
			<view class="flex flex-direction flex-wrap align-stretch benben-flex-layout phoneNumber_flex_1">
				<view class='flex flex-wrap align-center justify-center phoneNumber_fd1_0'>
					<image class='phoneNumber_fd1_0_c0' mode="aspectFit" src='/static/logo.png'></image>
				</view>
				<view class='flex flex-wrap align-center phoneNumber_fd1_1'>
					<image class='phoneNumber_fd1_1_c0' mode="aspectFit" :src='STATIC_URL+"169.png"'></image>
					<input class='flex-sub phoneNumber_fd1_1_c1' type="number" :placeholder="`请输入手机号`"
						confirm-type="done" :maxlength="11" placeholder-style="color:#999;font-size:28rpx"
						v-model="mobile" />
				</view>
				<view class='flex flex-wrap align-center phoneNumber_fd1_2'>
					<image class='phoneNumber_fd1_1_c0' mode="aspectFit" :src='STATIC_URL+"168.png"'></image>
					<input class='flex-sub phoneNumber_fd1_1_c1' type="number" :placeholder="`请输入验证码`"
						confirm-type="done" :maxlength="6" placeholder-style="color:#999;font-size:28rpx"
						v-model="code" />
					<benben-send-verification-code ref="vCode1686885616924" class=' phoneNumber_fd1_2_c2'
						after-text='后重新获取' before-text='获取验证码' type='5' :phone="mobile" :is-environment-verification='true'></benben-send-verification-code>
				</view>
				<!-- <view class='flex flex-wrap align-center phoneNumber_fd1_3'>
					<image class='phoneNumber_fd1_1_c0' mode="aspectFit" :src='STATIC_URL+"169.png"'></image>
					<benben-flex-password-diy v-model="password"
						class-name="flex flex align-center phoneNumber_fd1_3_c1" :placeholder="'请输入密码(6~12位字母+数字)'"
						:maxlength="12" :default-type='true' placeholder-style="color:#999;font-size:28rpx">
						<template #show>
							<text class='fu-iconfont2  phoneNumber_fd1_3_c1_icon1' data-type="show">&#xE837;</text>
						</template>
						<template #hide>
							<text class='fu-iconfont2  phoneNumber_fd1_3_c1_icon1' data-type="hide">&#xEBCC;</text>
						</template>
					</benben-flex-password-diy>
				</view> -->
				<button class='phoneNumber_fd1_4' @tap.stop="bangdmobileFunc()">确定</button>
			</view>

			<!---flex布局flex布局结束-->


		</view>
	</view>
</template>
<script>
	import {
		validate
	} from '@/common/utils/validate.js'
	export default {
		components: {},


		data() {
			return {
				"is_tk": false,
				"code": "",
				"password": "",
				"dataUserInfo": {
					"userinfo": {
						"user_token": "",
						"id": "",
						"avatar": "",
						"real_name": "",
						"nickname": "",
						"email": "",
						"gender": "",
						"mobile": "",
						"birthday": "",
						"client_id": "",
						"phone": ""
					}
				},
				"invite_code": "",
				"mobile": "",
				"third_type": "",
				"extend_info": "",
				type: 1,
			};
		},
		computed: {
			themeColor() {
				return this.$store.getters.themeColor
			},

		},
		watch: {},
		onLoad(options) {
			let {
				third_type,
				extend_info,
				type
			} = options
			if (third_type !== undefined) this.third_type = third_type
			if (extend_info !== undefined) this.extend_info = extend_info
			if (type !== undefined) this.type = type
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
			//绑定手机号
			async bangdmobileFunc() {
				if (!validate(this.mobile, 'require')) {
					this.$message.info('请输入手机号');
					return false;
				}
				if (!validate(this.mobile, 'phone')) {
					this.$message.info('请输入正确的手机号');
					return false;
				}
				if (!validate(this.code, 'require')) {
					this.$message.info('请输入验证码');
					return false;
				}
				if (!validate(this.code, 'captcha')) {
					this.$message.info('请输入正确的验证码');
					return false;
				}
				// if (!validate(this.password, 'require')) {
				// 	this.$message.info('请输入密码');
				// 	return false;
				// }
				// if (!validate(this.password, 'password')) {
				// 	this.$message.info('请输入确认密码（6~12位字母+数字');
				// 	return false;
				// }
				//请求方法
				//数据验证
				let third = 'wx_app'
				if(this.type==2){
					third = 'wx_mp'
				}
				let uinfo = JSON.stringify(JSON.parse(uni.getStorageSync(
					'Wxinfo_tmp'))) //{"openid":"","unionid":"","gender":"","nickname":"","avatar":"","code":""}
				let datadataUserInfo = await this.$api.post(global.apiUrls.post5d7757d28d076, {
					account: this.mobile,
					code: this.code,
					code_type: '5',
					password: this.password,
					invite_code: this.invite_code,
					account_type: 'mobile',
					third_type: third,
					extend_info: uinfo
				});

				if (datadataUserInfo.data.code != 1) {
					this.$message.info(datadataUserInfo.data.msg);
					return
				}
				let infodataUserInfo = datadataUserInfo.data;
				this.dataUserInfo = infodataUserInfo.data
				this.$store.commit('saveToken', this.dataUserInfo.userinfo.user_token)
				this.$store.commit('updateUserInfo', this.dataUserInfo.userinfo)
        this.getChatLogin()

			},
      getChatLogin(){
        this.$api
          .post(global.apiUrls.getFirstLogin, {
            uid: this.dataUserInfo.userinfo.chat_uid,
            user_key: this.dataUserInfo.userinfo.chat_user_key
          })
          .then(res => {
            console.log(res);
            this.$store.commit('updateUserInfo', {
              ...res.data.data.user_info,
              user_id: this.dataUserInfo.userinfo.id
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
      },
			//绑定手机号废弃勿删
			async bangdingFunc() {
				//请求方法
				//数据验证

				let datadataUserInfo = await this.$api.post(global.apiUrls.post5d7757d28d076, {
					account: this.mobile,
					code: this.code,
					code_type: '5',
					password: this.password,
					invite_code: this.invite_code,
					account_type: 'mobile',
					third_type: this.third_type,
					extend_info: this.extend_info
				});

				if (datadataUserInfo.data.code != 1) {
					this.$message.info(datadataUserInfo.data.msg);
					return
				}
				let infodataUserInfo = datadataUserInfo.data;
				this.dataUserInfo = infodataUserInfo.data

			}
		}
	};
</script>
<style lang="scss" scoped>
	.page {
		width: 100vw;
		overflow-x: hidden;
		min-height: calc(100vh - var(--window-bottom));
		background: var(--benbenbgColor1);
		background-size: 100% auto;
	}

	.phoneNumber_flex_0 {
		width: 750rpx;
		height: 88rpx;
		overflow: hidden;
		z-index: 10;
		top: 0rpx;
	}

	.phoneNumber_fd0_0_c0 {
		width: 20rpx;
		height: 36rpx;
		border-radius: 0rpx 0rpx 0rpx 0rpx;
		margin: 0rpx 0rpx 0rpx 32rpx;
	}

	.phoneNumber_fd0_0 {
		width: 100rpx;
		height: 88rpx;
	}

	.phoneNumber_flex_1 {
		padding: 0rpx 56rpx 0rpx 56rpx;
	}

	.phoneNumber_fd1_4 {
		background: #1B8BFA;
		border-radius: 50rpx 50rpx 50rpx 50rpx;
		font-size: 32rpx;
		color: var(--benbenFontColor3);
		width: 638rpx;
		height: 88rpx;
		line-height: 88rpx;
		margin: 78rpx 0rpx 32rpx 0rpx;
	}

	.phoneNumber_fd1_3_c1_icon1 {
		width: 88rpx;
		line-height: 88rpx;
		text-align: center;
		font-size: 40rpx;
	}

	::v-deep .phoneNumber_fd1_3_c1 {
		height: 88rpx;
		width: 500rpx;
		font-size: 32rpx;
		margin: 0rpx 0rpx 0rpx 32rpx;
	}

	.phoneNumber_fd1_3 {
		border-bottom: 1px solid #eee;
		background: #FFFFFF;
		margin: 32rpx 0rpx 32rpx 0rpx;
		padding: 0rpx 0rpx 0rpx 0rpx;
	}

	.phoneNumber_fd1_2_c2 {
		background: #F6F7F9;
		line-height: 40rpx;
		font-size: 28rpx;
		color: #333333;
		font-weight: 400;
		background-size: 100% auto;
		border-radius: 58rpx;
		padding: 12rpx 24rpx 12rpx 24rpx;
	}

	.phoneNumber_fd1_2 {
		border-bottom: 1px solid #eee;
		background: #FFFFFF;
		padding: 0rpx 0rpx 0rpx 0rpx;
	}

	.phoneNumber_fd1_1_c1 {
		height: 88rpx;
		margin: 0rpx 0rpx 0rpx 32rpx;
		color: var(--benbenFontColor0);
		font-size: 28rpx;
		font-weight: 400;
		line-height: 40rpx;
	}

	.phoneNumber_fd1_1_c0 {
		width: 34rpx;
		height: 34rpx;
		border-radius: 0rpx 0rpx 0rpx 0rpx;
	}

	.phoneNumber_fd1_1 {
		border-bottom: 1px solid #eee;
		background: #FFFFFF;
		padding: 0rpx 0rpx 0rpx 0rpx;
		margin: 124rpx 0rpx 32rpx 0rpx;
	}

	.phoneNumber_fd1_0_c0 {
		width: 148rpx;
		height: 148rpx;
		border-radius: 33rpx;
	}

	.phoneNumber_fd1_0 {
		margin: 140rpx 0rpx 0rpx 0rpx;
	}
  .verificationCodeLogin_fd0_0_c0_c0_hief {
    font-size: 36rpx;
    color: #333;
  }
</style>
