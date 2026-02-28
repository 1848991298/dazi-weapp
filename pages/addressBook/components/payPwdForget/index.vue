<template>
	<view style="height: 100vh;">
		<BenNavigation :onlyLogo="false" :onlyTitle="false" background="#fff">
			<template>
				<view class="fu-fs36 text-333 text-weight-500 flex justify-between align-center padding-top-20 padding-right-32 padding-left-32 padding-bottom-20">
					<view><text class="cuIcon-back" @click="back_"></text></view>
					<view class="">输入支付密码</view>
					<view></view>
				</view>
			</template>
		</BenNavigation>
		<view class=" padding-bottom-24" :style="{ paddingTop: 96 + StatusBar + 'rpx' }"></view>
		<view class="flex flex-column align-center margin-top-160">
			<view class="flex align-center margin-bottom-24">
				<view class="margin-right-10 text-weight-500 text-333 fu-fs40">¥</view>
				<view class="text-weight-500 text-333 fu-fs56">{{form.money}}</view>
			</view>
			<u-code-input v-model="code" :maxlength="6" :focus="false" :disabledKeyboard="true" :adjustPosition="false"></u-code-input>
			<view class="fu-fs24 margin-top-16" style="color: #6C93FF;">忘记密码？</view>
		</view>
		<u-keyboard
			size="44"
			@change="changeKey"
			@backspace="backspace"
			ref="uKeyboard"
			mode="number"
			:show="true"
			:tooltip="false"
			:dotDisabled="true"
			:overlay="false"
		></u-keyboard>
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
			}
		};
	},
	onLoad(options) {
		if (options) {
			this.form.description = options.description;
			this.form.money = options.money;
			this.form.number = options.number;
			this.form.chat_group_id = options.id;
		}
	},
	methods: {
		backspace(val) {
			console.log(val);
			this.codeList.pop();
			this.code = this.codeList.join('');
		},
		async changeKey(val) {
			console.log(val);
			this.codeList.push(val);
			if (this.codeList.length > 6) {
			} else if (this.codeList.length === 6) {
				// 检查密码

				let resK = await this.$api.post(global.apiUrls.ischeckPwds, {pay_password: this.code})
				console.log(resK)
				return
				// end
				uni.showToast({
					title: '正在装红包'
				});
				let res = await this.$api.post(global.apiUrls.groupBao, this.form);
				console.log(res);
				if(res.data.code === '1') {
					uni.hideLoading()
					// 记录我发送的消息
					let obj = {
						groupId: this.groupId,
						list: [res.data.data]
					};
					this.$store.commit('UPDATE_GROUP_MESSAGE_LIST', obj);
					setTimeout(() => {
						// 回到群聊
						uni.redirectTo({
							url: `/pages/addressBook/components/chatRealGroup/index?type=group&group_id=${this.form.chat_group_id}&id=GRP-${this.form.chat_group_id}`
						})
					},500)
				} else {
					this.$message.info('红包发送失败')
				}
			} else {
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
