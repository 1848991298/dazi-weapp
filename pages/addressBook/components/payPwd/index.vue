<template>
	<view style="height: 100vh;">
		<BenNavigation :onlyLogo="false" :onlyTitle="false" background="#fff">
			<template>
				<view
					class="fu-fs36 text-333 text-weight-500 flex justify-between align-center padding-top-20 padding-right-32 padding-left-32 padding-bottom-20">
					<view><text class="cuIcon-back" @click="backs_"></text></view>
					<view class="">输入支付密码</view>
					<view></view>
				</view>
			</template>
		</BenNavigation>
		<view class=" padding-bottom-24" :style="{ paddingTop: 96 + StatusBar + 'rpx' }"></view>
		<view class="flex flex-column align-center margin-top-160">
			<view class="flex align-center margin-bottom-24">
				<view class="margin-right-10 text-weight-500 text-333 fu-fs40">¥</view>
				<view class="text-weight-500 text-333 fu-fs56">{{ Number(form.money).toFixed(2) }}</view>
			</view>
			<u-code-input dot v-model="code" :maxlength="6" :focus="false" :disabledKeyboard="true"
				:adjustPosition="false"></u-code-input>
			<view class="fu-fs24 margin-top-16" style="color: #6C93FF;" @click="toForgets">忘记密码？</view>
		</view>
		<u-keyboard size="44" @change="changeKey" @backspace="backspace" ref="uKeyboard" mode="number" :show="true"
			:tooltip="false" :dotDisabled="true" :overlay="false"></u-keyboard>
	</view>
</template>

<script>
	import BenNavigation from "@/pages/addressBook/useComponents/ben-navigation/Navigation.vue";
	export default {
		components: {
			BenNavigation
		},
		data() {
			return {
				code: '',
				codeList: [],
				form: {
					chat_group_id: '',
					chat_type: 2,
					description: '',
					money: 0,
					number: 0
				},
				back: '',
				type: '',
				is_top: 0
			};
		},
		onLoad(options) {
			if (options) {
				this.form.description = options.description ? options.description : '恭喜发财，大吉大利';
				this.form.money = Number(options.money).toFixed(2);
				this.form.number = options.number;
				this.form.chat_group_id = options.id;
				this.type = options.type
				this.is_top = options.is_top
				this.back = options.back
			}
		},
		methods: {
			backs_() {
				if (this.back == 1) {
					//  /pages/addressBook/components/chatReal/index?type=one六&id=C2C-${this.form.chat_group_id}&to=${this.form.chat_group_id}
					uni.redirectTo({
						url: `/pages/addressBook/components/turnMoney/index`
					})
					return
				}
				uni.redirectTo({
					url: `/pages/addressBook/components/packMoney/index?id=${this.form.chat_group_id}`
				})
			},
			toForgets() {
				uni.navigateTo({
					url: '/pages/index/setting/change-pay-password/index'
				})
				// uni.navigateTo({
				// 	url: '/pages/index/setting/modify-password-verify-phone/index?type=1'
				// })
			},
			backspace(val) {
				this.codeList.pop();
				this.code = this.codeList.join('');
			},
			async changeKey(val) {
				if (this.codeList.length >= 6) {
					return;
				} else if (this.codeList.length >= 5) {
					this.codeList.push(val);
					this.code = this.codeList.join('');
					// 检查密码
					uni.showLoading({
						title: '加载中'
					});
					let resK = await this.$api.post(global.apiUrls.ischeckPwds, {
						pay_password: this.code
					});
					console.log(resK);
					uni.hideLoading()
					if (resK.data.code === '1') {
						if (resK.data.msg === '未设置支付密码') {
							uni.showLoading({
								title: '未设置支付密码'
							});
							let {
								description,
								money,
								number,
								chat_group_id
							} = this.form;
							setTimeout(() => {
								uni.hideLoading();
								uni.navigateTo({
									url: '/pages/index/setting/change-pay-password/index'
								})
								// uni.navigateTo({
								// 	url: '/pages/index/setting/modify-password-verify-phone/index?type=1'
								// })
								// uni.navigateTo({
								// 	url: `/pages/addressBook/components/payPwdSet/index?money=${money}&number=${number}&description=${description}&id=${chat_group_id}`
								// });
							}, 500);
							return;
						}
						if (resK.data.msg === '支付密码正确') {
							if (this.type === 'single') {
								// 转账
								uni.showToast({
									icon: 'none',
									title: '正在转账'
								});
								let singleForm = {
									description: this.form.description, // 备注
									chat_to: this.form.chat_group_id, // 收款人id 【聊天系统的uid】
									money: this.form.money // 转账金额
								}
								console.log(singleForm)
								let res = await this.$api.post(global.apiUrls.preCreateTurnMoney, singleForm);
								console.log(res);
								if (res.data.code === '1') {
									// 转账成功
									let obj = {
										to: this.form.chat_group_id,
										list: [res.data.data]
									};
									this.$store.commit('UPDATE_MESSAGE_LIST', obj);
									uni.hideLoading()
									uni.redirectTo({
										url: `/pages/addressBook/components/chatReal/index?type=one&id=C2C-${this.form.chat_group_id}&to=${this.form.chat_group_id}&isTop=${this.is_top}`
									});
								} else {
									uni.hideLoading()
									this.$message.info(res.data.msg)
								}
								return
							}
							// 红包
							uni.showToast({
								icon: 'none',
								title: '正在装红包'
							});
							let res = await this.$api.post(global.apiUrls.groupBao, this.form);
							console.log(res);
							if (res.data.code === '1') {
								uni.hideLoading();
								// 记录我发送的消息
								let obj = {
									groupId: this.form.chat_group_id,
									list: [res.data.data]
								};
								this.$store.commit('UPDATE_GROUP_MESSAGE_LIST', obj);
								setTimeout(() => {
									// 回到群聊
									uni.redirectTo({
										url: `/pages/addressBook/components/chatRealGroup/index?type=group&group_id=${this.form.chat_group_id}&id=GRP-${this.form.chat_group_id}`
									});
								}, 500);
							} else {
								this.$message.info(res.data.msg);
							}
							return
						}
						this.$message.info('支付密码错误')
					}

				} else {
					this.codeList.push(val);
					this.code = this.codeList.join('');
				}
			}
		}
	};
</script>

<style>
	page {
		background: #fff;
	}

	.sea_ {
		position: relative;
	}

	.sea_::before {
		content: '';
		display: inline-block;
		width: 24rpx;
		height: 24rpx;
		/* background: url($backUrl+'my/search-icon.png') no-repeat; */
		background-size: cover;
		position: absolute;
		top: 24rpx;
		left: 240rpx;
	}

	.u-code-input__item[data-v-3e9c6c27] {
		width: 88rpx;
		height: 88rpx;
		background: #f6f6f6 !important;
	}
</style>
