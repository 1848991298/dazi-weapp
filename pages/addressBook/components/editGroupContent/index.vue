<template>
	<view>
		<BenNavigation :onlyLogo="false" :onlyTitle="false" background="#F9F9F9">
			<template>
				<view class="fu-fs36 text-333 text-weight-500 flex justify-between align-center padding-top-20 padding-right-32 padding-left-32 padding-bottom-20">
					<view class=""><text class="cuIcon-back" @click="back_"></text></view>
					<view>群公告</view>
					<view class="text-333 fu-fs28 text-weight-400" @click="toAdd"></view>
				</view>
			</template>
		</BenNavigation>
		<view class=" padding-bottom-24 padding-right-32 padding-left-32" :style="{ paddingTop: 86 + StatusBar + 'rpx' }"></view>
		<view class="margin-top-32 text-333 fu-fs28 padding-left-32 padding-right-32">
			<textarea v-model="form.intro" placeholder="请输入公告内容" class="radius-16 fu-fs28 width-686" style="background-color: #f6f6f6;padding: 24rpx;"></textarea>
		</view>
		<view @click="commit" class="gbtns_ height-80 width-370 radius-16 fu-fs32 position-absolute  line-height-80 text-white" style="background-color: #58BE6B;">保存</view>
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
			form: {
				from: '',
				api_token: '',
				intro: '',
				group_id: ''
			}
		};
	},
	onLoad(options) {
		if (options) {
			this.form.intro = options.content;
			this.form.group_id = options.id;
			let { api_token, uid } = this.$store.state.WSURL;
			this.form.from = uid;
			this.form.api_token = api_token;
		}
	},
	methods: {
		async commit() {
			console.log(this.form)
			let res = await this.$api.post(global.apiUrls.updateGroupContent, this.form);
			console.log(res)
			if(res.data.code === '1') {
				this.$message.info('保存成功')
				uni.$emit('updateGroup', this.form.intro)
				setTimeout(() => {
					uni.navigateBack()
				},500)
			} else{
				this.$message.info(res.data.msg)
			}
		}
	}
};
</script>

<style>
.gbtns_ {
	left: calc(50% - 185rpx);
	bottom: 40rpx;
	text-align: center;
}
</style>
