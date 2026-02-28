<template>
	<view>
		<BenNavigation :onlyLogo="false" :onlyTitle="false" background="#F9F9F9">
			<template>
				<view class="fu-fs36 text-333 text-weight-500 flex justify-between align-center padding-top-20 padding-right-32 padding-left-32 padding-bottom-20">
					<view class=""><text class="cuIcon-back" @click="back_"></text></view>
					<view>添加好友</view>
					<view class="text-333 fu-fs28 text-weight-400"></view>
				</view>
			</template>
		</BenNavigation>
		<view class=" padding-bottom-24 padding-right-32 padding-left-32" :style="{ paddingTop: 100 + StatusBar + 'rpx' }"></view>

		<view class="padding-right-32 padding-left-32">
			<view class="text-333 fu-fs32 margin-bottom-24">添加说明</view>
			<textarea v-model="form.content" placeholder="添加说明" class="radius-16 fu-fs28 width-686" style="padding: 24rpx;background: #f6f6f6;" cols="30" rows="10"></textarea>
			<view class="text-333 fu-fs32 margin-top-40 margin-bottom-24">设置备注</view>
			<input v-model="form.nickname" maxlength="12" placeholder="备注" type="text" class="padding-left-24 height-108 line-height-108 width-686 fu-fs28 radius-16" style="background: #f6f6f6;" />
			<!-- <view class="text-333 fu-fs32 margin-top-40 margin-bottom-24">标签</view>
			<view class="border-bottom padding-bottom-24 flex align-center justify-between" @click="addTags">
				<view class="text-333 fu-fs28">添加标签</view>
				<image src="../../../../static/my/right-icon1.png" class="width-40 height-40" mode=""></image>
			</view> -->
		</view>
		<view
			@click="commit"
			class="position-absolute enter_ width-370 height-80 radius-16 text-white line-height-80 fu-fs32 text-weight-500"
			style="text-align: center;background: #58BE6B;"
		>
			确定
		</view>
	</view>
</template>

<script>
import BenNavigation from "@/pages/addressBook/useComponents/ben-navigation/Navigation.vue";
import BenChatBox from '@/pages/addressBook/useComponents/ben-chatBox/index.vue';
import BenBtn from '@/pages/addressBook/useComponents/ben-btn/index.vue';
export default {
	components: {
		BenNavigation,
		BenChatBox,
		BenBtn
	},
	data() {
		return {
			indexList: ['三天前'],
			form: {
				from: '', // 我
				to: '', // 对方
				source: 1, // 来源
				tag_id: '', // 标签id
				nickname: '', // 备注名
				content: '', // 说明
				api_token: ''
			}
		};
	},
	onLoad(options) {
		this.form.to = options.uid;
		let { api_token, uid } = this.$store.state.WSURL;
		this.form.from = uid;
		this.form.api_token = api_token;
	},
	methods: {
		addTags() {
			uni.navigateTo({
				url: '/pages/addressBook/components/giveUserTag/index'
			});
		},
		async commit() {
			let res = await this.$api.post(global.apiUrls.applyToFriends, this.form);
			console.log(res);
			if(res.data.code === '1') {
				this.$message.info('已发送申请，等待对方同意')
				setTimeout(() =>{
					uni.navigateBack({
						delta:1
					})
				},500)
			} else {
				this.$message.info(res.data.msg)
				setTimeout(() => {
					uni.navigateBack({
						delta:1
					})
				},500)

			}
		}
	}
};
</script>

<style>
.enter_ {
	bottom: 30rpx;
	left: calc(50% - 185rpx);
}
</style>
