<template>
	<view style="height: 100vh;">
		<BenNavigation :onlyLogo="false" :onlyTitle="false" background="#fff">
			<template>
				<view class="fu-fs36 text-333 text-weight-500 flex justify-between align-center padding-top-20 padding-right-32 padding-left-32 padding-bottom-20">
					<view><text class="cuIcon-back" @click="back_"></text></view>
					<view class="">确认支付密码</view>
					<view></view>
				</view>
			</template>
		</BenNavigation>
		<view class=" padding-bottom-24" :style="{ paddingTop: 96 + StatusBar + 'rpx' }"></view>
		<view class="flex flex-column align-center margin-top-160"><u-code-input dot v-model="code" :maxlength="6" :focus="true" :disabledKeyboard="true"></u-code-input></view>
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
				description: '',
				money: 0,
				number: 0,
				codeEnter: ''
			}
		};
	},
	onLoad(options) {
		if (options) {
			this.codeEnter = options.code;
			this.form.description = options.description;
			this.form.money = options.money;
			this.form.number = options.number;
			this.form.chat_group_id = options.id;
		}
	},
	methods: {
		backspace(val) {
			this.codeList.pop();
			this.code = this.codeList.join('');
			console.log(this.code);
		},
		async changeKey(val) {
			if (this.codeList.length >= 6) {
				this.$message.info('密码不一致,请检查密码');
				return;
			} else if (this.codeList.length >= 5) {
				this.codeList.push(val);
				this.code = this.codeList.join('');
				// 设置密码
				if (this.codeEnter !== this.code) {
					this.$message.info('密码不一致,请检查密码');
					return;
				}
				let res = await this.$api.post(global.apiUrls.setPwds, { set_pay_password: this.code });
				console.log(res);
				if (res.data.code === '1') {
					let { chat_group_id, money, number, description } = this.form;
					uni.redirectTo({
						url: `/pages/addressBook/components/payPwd/index?money=${money}&number=${number}&description=${description}&id=${chat_group_id}`
					});
				} else {
					this.$message.info('设置支付密码失败');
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
	background: url($backUrl+'my/search-icon.png') no-repeat;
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
