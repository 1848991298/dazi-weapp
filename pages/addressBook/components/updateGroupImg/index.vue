<template>
	<view>
		<BenNavigation :onlyLogo="false" :onlyTitle="false" background="#F9F9F9">
			<template>
				<view
					class="fu-fs36 text-333 text-weight-500 flex justify-between align-center padding-top-20 padding-right-32 padding-left-32 padding-bottom-20">
					<view><text class="cuIcon-back" @click="back_"></text></view>
					<view class="text-333 fu-fs28 text-weight-400">修改群头像</view>
					<view></view>
				</view>
			</template>
		</BenNavigation>
		<view class="bg-white padding-bottom-24" :style="{ paddingTop: 112 + StatusBar + 'rpx' }"></view>
		<view>
			<fuUpload :max="1" @change="changeImg" :defData="path ? [{ path }] : []" />
		</view>
		<view @click="commit" class="fu-fs32 text-white width-370 height-80 btns_ radius-16 height-80 line-height-80 "
			style="text-align: center;background-color: #58BE6B;">
			确定
		</view>
	</view>
</template>

<script>
	import BenNavigation from "@/pages/addressBook/useComponents/ben-navigation/Navigation.vue";
	import BenChatBox from '@/pages/addressBook/useComponents/ben-chatBox/index.vue';
	import BenBtn from '@/pages/addressBook/useComponents/ben-btn/index.vue';
	import fuUpload from '@/components/fu-upload/fu-upload.vue';
	export default {
		components: {
			BenNavigation,
			BenChatBox,
			BenBtn,
			fuUpload
		},
		data() {
			return {
				form: {
					from: '',
					api_token: '',
					group_id: '',
					thumb: ''
				},
				path: '',
				type: 1
			};
		},
		onLoad(options) {
			if (options) {
				this.form.group_id = options.id;
				let {
					api_token,
					uid,
					user_info
				} = this.$store.state.WSURL;
				this.form.from = uid;
				this.form.api_token = api_token;
				this.path = options.path;
				console.log('我进页面了', this.$store.state.WSURL);
			}
		},
		methods: {
			changeImg(val) {
				if (val.length <= 0) {
					this.form.thumb = ''
					return
				}
				this.form.thumb = val[0].id;
			},
			async commit() {
				if (this.form.thumb == '') {
					return this.$message.info('请上传修改的头像')
				}
				let {
					api_token,
					uid,
					user_info
				} = this.$store.state.WSURL;
				this.form.from = uid;
				this.form.api_token = api_token;
				let res = await this.$api.post(global.apiUrls.updateGroupInfo, this.form);
				console.log(res);
				if (res.data.code === '1') {
					this.$message.info('修改成功');
					uni.$emit('updateGroupInfo');
					setTimeout(() => {
						uni.navigateBack();
					}, 500);
				} else {
					this.$message.info(res.data.msg);
				}
			}
		}
	};
</script>

<style>
	page {
		background: #fff;
	}

	.btns_ {
		position: absolute;
		bottom: 40rpx;
		left: calc(50% - 185rpx);
	}

	.clear_ {
		width: 40rpx;
		height: 40rpx;
		position: absolute;
		right: 24rpx;
		top: 20rpx;
		/* background: url($backUrl+'clears.png') no-repeat; */
		background-size: cover;
	}

	.grid {
		justify-content: center;
	}
</style>
