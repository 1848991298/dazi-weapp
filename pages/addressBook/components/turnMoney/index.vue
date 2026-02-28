<template>
	<view style="height: 100vh;" @click.self="allConfig">
		<BenNavigation :onlyLogo="false" :onlyTitle="false" background="#F9F9F9">
			<template>
				<view class="fu-fs36 text-333 text-weight-500 flex justify-between align-center padding-top-20 padding-right-32 padding-left-32 padding-bottom-20">
					<view><text class="cuIcon-back" @click="backs_"></text></view>
					<view class="">转账</view>
					<view class="text-333 fu-fs28 text-weight-500 fu-fs36" @click="toInfos"></view>
				</view>
			</template>
		</BenNavigation>
		<view class="bg-white padding-bottom-24" :style="{ paddingTop: 90 + StatusBar + 'rpx' }"></view>
		<view class="flex flex-column align-center padding-top-20">
			<image :src="toUserInfo.userInfo.avatar" class="width-80 height-80" style="border-radius: 12rpx;" mode="aspectFill"></image>
			<view class="fu-fs32 text-333 text-weight-500 margin-top-16">{{ toUserInfo.remark ? toUserInfo.remark : toUserInfo.userInfo.nickname }}</view>
		</view>
		<view class="height-500 bg-white margin-top-32 padding-top-40 padding-right-32 padding-left-32" style="border-radius: 24rpx 24rpx 0 0;">
			<view class="text-666 fu-fs24 margin-bottom-24">转账金额</view>
			<view class="flex align-center">
				<view class="text-333 text-weight-500 fu-fs74 margin-right-20">¥</view>
				<input @focus="focusKey" v-model="value" type="text" class="height-100 border-bottom fu-fs74 text-333" style="flex: 1;" />
			</view>
			<view
				class="fu-fs24 margin-top-24"
				style="color: #6C93FF;"
				@click="
					showConfig = true;
					showKeybord = false;
				"
			>
				添加转账说明
			</view>
		</view>
		<!-- 键盘 -->
		<mono-keyboard :show="true" @confirm="confirmKey" @change="changeKey"></mono-keyboard>
		<!-- 转账说明 -->
		<u-popup :show="showConfig" :round="10" mode="bottom" @close="showConfig = false">
			<view class="padding-right-24 padding-left-24">
				<view class=" height-100 bg-white line-height-100  text-333 fu-fs32 text-weight-500" style="text-align: left;">转账说明</view>
				<view class=" margin-bottom-32">
					<input v-model="form.description" maxlength="50" type="text" class="height-100 fu-fs32 bg-f9 radius-16 padding-left-24" placeholder="仅双方可见,最多50个字" />
				</view>
				<view class="flex">
					<view class="width-214 margin-bottom-24" style="margin: 0 auto;" ><BenBtn @change="cancelConfig"   title="取消" background="#aaa" /></view>
					<view class="width-214 margin-bottom-24" style="margin: 0 auto;"><BenBtn @change="showConfig = false" title="确定" /></view>
				</view>
			</view>
		</u-popup>
	</view>
</template>

<script>
import BenNavigation from "@/pages/addressBook/useComponents/ben-navigation/Navigation.vue";
import BenBtn from '@/pages/addressBook/useComponents/ben-btn/index.vue';
import monokeyboard from '@/components/mono-keyboard/mono-keyboard.vue';
export default {
	components: {
		BenNavigation,
		BenBtn,
		monokeyboard
	},
	data() {
		return {
			showKeybord: false,
			value: '',
			showConfig: false,
			toUserInfo: {},
			form: {
				description: '', // 备注
				chat_to: '', // 收款人id 【聊天系统的uid】
				money: '' // 转账金额
			}
		};
	},
	onShow() {
		if (uni.getStorageSync('get_zhuan_info')) {
			console.log(uni.getStorageSync('get_zhuan_info'));
			this.toUserInfo = uni.getStorageSync('get_zhuan_info');
		}
	},
	methods: {
		backs_(){
			uni.redirectTo({
				url: `/pages/addressBook/components/chatReal/index?type=one&id=${this.toUserInfo.session_id}&to=${this.toUserInfo.to}&isTop=0`
			})
		},
		cancelConfig() {
			this.form.description = '';
			this.showConfig = false;
		},
		allConfig() {
			this.showKeybord = false;
		},
		focusKey() {
			uni.hideKeyboard();
			this.showKeybord = true;
		},
		changeKey(val) {
			console.log(val);
			this.value = val;
		},
		// 转账按钮
		async confirmKey(val) {
			console.log(val);
			uni.redirectTo({
				url: `/pages/addressBook/components/payPwd/index?back=1&type=single&money=${val}&number=${0}&description=${
					this.form.description === '' ? '请收款' : this.form.description
				}&id=${this.toUserInfo.userInfo.uid}&is_top=${this.toUserInfo.is_top}`
			});
			return;
			this.form.money = val;
			this.form.chat_to = this.toUserInfo.userInfo.uid;
			console.log(this.form);
			let res = await this.$api.post(global.apiUrls.preCreateTurnMoney, this.form);
			console.log(res);
			if (res.data.code === '1') {
				// 转账成功
				let obj = {
					to: this.form.chat_to,
					list: [res.data.data]
				};
				this.$store.commit('UPDATE_MESSAGE_LIST', obj);
			}
		},
		changeOut() {
			this.$refs.inputs.CLOSE();
		},
		toInfos() {
			uni.navigateTo({
				url: '/pages/addressBook/components/chatInfo/index'
			});
		},
		open() {},
		toRemark() {
			uni.navigateTo({
				url: '/pages/addressBook/components/setRemark/index'
			});
		},
		// 更多信息
		moreInfo() {
			console.log(1);
			uni.navigateTo({
				url: '/pages/addressBook/components/moreInfo/index'
			});
		}
	}
};
</script>

<style>
page {
	background: #f9f9f9;
}
</style>
